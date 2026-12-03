"""Package an already-built, clean Generation II checkout."""
import argparse
import csv
from hashlib import file_digest, sha256
import json
from pathlib import Path
import re
import subprocess
from zipfile import ZIP_STORED, ZipFile, ZipInfo

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--out", type=Path, required=True)
args = parser.parse_args()
dist = Path("dist").resolve()
out = args.out.resolve()
archive_name = "AXIOM_INVITE_GENERATION_II_RC2026.zip"
manifest_name = "AXIOM_INVITE_GENERATION_II_RC2026.manifest.json"
if out.is_relative_to(dist):
    parser.error("output must be outside dist")

def git(*command):
    return subprocess.check_output(["git",*command],text=True).strip()

if git("status","--porcelain","--untracked-files=no"):
    raise SystemExit("Package from a clean Git checkout.")

def digest(path):
    with path.open("rb") as stream:
        return file_digest(stream,"sha256").hexdigest()

with Path("docs/r3/LEGACY_SHA256.tsv").open() as stream:
    legacy=list(csv.DictReader(stream,delimiter="\t"))
if len(legacy)!=37:
    raise SystemExit("Expected 37 original files.")
for item in legacy:
    for root in (dist,dist/"legacy/2025"):
        target=root/item["path"]
        if digest(target)!=item["sha256"] or target.stat().st_size!=int(item["bytes"]):
            raise SystemExit(f"Legacy drift: {target}")

with Path("docs/r5/ASSET_REUSE_MANIFEST.csv").open(newline="") as stream:
    approved = {row["destination"].removeprefix("public/"):row["sha256_reused_bytes_or_reference"]
                for row in csv.DictReader(stream) if row["destination"].startswith("public/")}
for path, recorded in approved.items():
    if digest(dist/path)!=recorded:
        raise SystemExit(f"Approved asset drift: {path}")

fixed={".nojekyll","reconstruction/index.html","legacy/index.html","legacy/fallback.html","generation-2026.json"}
historical={prefix+item["path"] for item in legacy for prefix in ("","legacy/2025/")}
compiled=re.compile(r"assets/(fallback|reconstruction|styles|modulepreload-polyfill)-[A-Za-z0-9_-]+\.(js|css)\Z")
files=sorted((path for path in dist.rglob("*") if path.is_file() or path.is_symlink()),key=lambda path:path.relative_to(dist).as_posix().encode())
paths={path.relative_to(dist).as_posix() for path in files}
required=historical|fixed|set(approved)
chunks=paths-required
if not required<=paths or len(chunks)!=4 or not all(compiled.fullmatch(name) for name in chunks):
    raise SystemExit(f"Unexpected output set. Missing={sorted(required-paths)} extras={sorted(chunks)}")
if (dist/"generation-2026.json").read_bytes() != Path("public/generation-2026.json").read_bytes():
    raise SystemExit("Generation marker drift.")

restricted=re.compile(rb"(?i)gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{35,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|https?://axiomgates\.com/(?:admin|internal)\b")
records=[]
for path in files:
    name=path.relative_to(dist).as_posix()
    if path.is_symlink():
        raise SystemExit(f"Unexpected symlink: {name}")
    data=path.read_bytes()
    if name not in historical and name.endswith((".html",".js",".css",".json",".svg")) and restricted.search(data):
        raise SystemExit(f"Restricted marker in {name}")
    records.append({"path":name,"bytes":len(data),"sha256":sha256(data).hexdigest()})

out.mkdir(parents=True,exist_ok=True)
archive=out/archive_name
sidecar=out/manifest_name
if archive.exists() or sidecar.exists():
    raise SystemExit("Choose an empty output location.")
created=[]
try:
    with ZipFile(archive,"x",compression=ZIP_STORED) as package:
        created.append(archive)
        for record in records:
            name=record["path"]
            data=(dist/name).read_bytes()
            if sha256(data).hexdigest()!=record["sha256"]:
                raise RuntimeError(f"Build changed during packaging: {name}")
            info=ZipInfo(name,(1980,1,1,0,0,0))
            info.create_system=3
            info.external_attr=0o100644<<16
            package.writestr(info,data)
    with ZipFile(archive) as package:
        if package.testzip() is not None or package.namelist()!=[record["path"] for record in records]:
            raise RuntimeError("Archive verification failed.")
    manifest={
        "schema":1,"repository":"Endevor-VIK/AXIOM_INVITE","generation":"II / 2026",
        "source_commit":git("rev-parse","HEAD"),"source_tree":git("rev-parse","HEAD^{tree}"),
        "archive":archive_name,"archive_bytes":archive.stat().st_size,"archive_sha256":digest(archive),
        "legacy_sources_verified":len(legacy),"fixtures_excluded":True,"entry":"reconstruction/","files":records,
    }
    with sidecar.open("x",encoding="utf-8",newline="\n") as stream:
        created.append(sidecar)
        stream.write(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n")
except Exception:
    for file in created:
        file.unlink(missing_ok=True)
    raise
print(manifest["archive_sha256"],archive.name)
print(digest(sidecar),sidecar.name)
