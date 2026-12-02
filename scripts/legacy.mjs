import {createHash} from 'node:crypto'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {dirname,join} from 'node:path'

const digest = value => createHash('sha256').update(value).digest('hex')
const [header,...rows] = (await readFile('docs/r3/LEGACY_SHA256.tsv','utf8')).trimEnd().split('\n')
if (header !== 'path\tbytes\tsha256\tgit_blob\tmode' || rows.length !== 37) throw new Error('Legacy manifest mismatch')
for (const row of rows) {
  const [file,size,sha] = row.split('\t')
  if (file.startsWith('/') || file.split('/').includes('..')) throw new Error('Invalid manifest path')
  const bytes = await readFile(file)
  if (bytes.length !== Number(size) || digest(bytes) !== sha) throw new Error(`Legacy source drift: ${file}`)
  if (process.argv.includes('--source-only')) continue
  for (const root of ['dist','dist/legacy/2025']) {
    const target = join(root,file)
    if (!process.argv.includes('--verify-only')) {
      await mkdir(dirname(target),{recursive:true})
      await writeFile(target,bytes,{flag:'wx'})
    }
    if (digest(await readFile(target)) !== sha) throw new Error(`Legacy build drift: ${target}`)
  }
}
if (!process.argv.includes('--source-only') && !process.argv.includes('--verify-only')) await writeFile('dist/.nojekyll','')
console.log('Legacy manifest verified (37 files'+(process.argv.includes('--source-only') ? ', source only).' : ', source and both output trees).'))
