const scan = document.querySelector<HTMLButtonElement>('#scan')!
const destination = document.querySelector<HTMLAnchorElement>('#destination')!
const statusLine = document.querySelector<HTMLElement>('#status')!
const media = matchMedia('(prefers-reduced-motion: reduce)')
let timer:number|undefined
function reveal() {
  clearTimeout(timer)
  destination.hidden = false
  scan.disabled = true
  statusLine.textContent = 'Packaged archive node available. Choose whether to open it.'
}
function begin() {
  scan.disabled = true
  statusLine.textContent = 'Reading the packaged fallback list…'
  if (media.matches) reveal()
  else timer = window.setTimeout(reveal, 6000)
}
if (media.matches) reveal()
else scan.addEventListener('click',begin)
media.addEventListener('change',event=>{if(event.matches) reveal()})
