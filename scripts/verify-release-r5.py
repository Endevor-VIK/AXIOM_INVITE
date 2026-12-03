"""Verify and safely unpack the sealed Generation II R5 release."""
import argparse
from hashlib import file_digest, sha256
import json
from pathlib import Path, PurePosixPath
import stat
from zipfile import ZipFile

EXPECTED_ARCHIVE_SHA256 = "fa6c2cf67f664219779acba805c01c4990d5527140045089a96dd47d51a7a558"
EXPECTED_MANIFEST_SHA256 = "adac9ee9eba5406b7145df10f34dc5d753daa73aa84d70a60d4508da5b808fcb"
EXPECTED_COMMIT = "76f86dbf09409858950ec8993aca39fad38e7eaa"
EXPECTED_TREE = "f2c4a197e8a1ad55cfcf6ceb081e095e06c44270"
ARCHIVE_NAME = "AXIOM_INVITE_GENERATION_II_RC2026.zip"


def digest(path: Path) -> str:
    with path.open("rb") as stream:
        return file_digest(stream, "sha256").hexdigest()


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--archive", type=Path, required=True)
    parser.add_argument("--manifest", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    archive = args.archive.resolve()
    manifest_path = args.manifest.resolve()
    out = args.out.resolve()

    if digest(archive) != EXPECTED_ARCHIVE_SHA256:
        raise SystemExit("R5 archive digest mismatch")
    if digest(manifest_path) != EXPECTED_MANIFEST_SHA256:
        raise SystemExit("R5 manifest digest mismatch")
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    if (
        manifest["archive"] != ARCHIVE_NAME
        or manifest["archive_sha256"] != EXPECTED_ARCHIVE_SHA256
        or manifest["archive_bytes"] != archive.stat().st_size
        or archive.stat().st_size != 88997626
        or manifest["source_commit"] != EXPECTED_COMMIT
        or manifest["source_tree"] != EXPECTED_TREE
        or manifest["entry"] != "reconstruction/"
    ):
        raise SystemExit("R5 manifest identity mismatch")

    out.mkdir(parents=True, exist_ok=False)
    with ZipFile(archive) as package:
        if package.testzip() is not None:
            raise SystemExit("R5 archive CRC failure")
        infos = package.infolist()
        if len(infos) != 96 or len(infos) != len(manifest["files"]):
            raise SystemExit("R5 entry count mismatch")
        seen = set()
        for info, record in zip(infos, manifest["files"]):
            name = info.filename
            path = PurePosixPath(name)
            if (
                name != record["path"]
                or name in seen
                or path.is_absolute()
                or ".." in path.parts
                or "\\" in name
                or stat.S_ISLNK(info.external_attr >> 16)
            ):
                raise SystemExit(f"Unsafe or unexpected R5 entry: {name}")
            seen.add(name)
            data = package.read(info)
            if len(data) != record["bytes"] or sha256(data).hexdigest() != record["sha256"]:
                raise SystemExit(f"R5 payload mismatch: {name}")
            target = out.joinpath(*path.parts)
            target.parent.mkdir(parents=True, exist_ok=True)
            with target.open("xb") as stream:
                stream.write(data)

    legacy = [name for name in seen if name.startswith("legacy/2025/")]
    if len(legacy) != 37:
        raise SystemExit("R5 Legacy placement count mismatch")
    for archived in legacy:
        original = archived.removeprefix("legacy/2025/")
        if (out / archived).read_bytes() != (out / original).read_bytes():
            raise SystemExit(f"R5 Legacy placement mismatch: {original}")
    print(f"Verified and unpacked 96 sealed files to {out}")


if __name__ == "__main__":
    main()
