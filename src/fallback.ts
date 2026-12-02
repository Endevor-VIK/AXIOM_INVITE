const destination = document.querySelector<HTMLAnchorElement>('#destination')!
const statusLine = document.querySelector<HTMLElement>('#status')!
const media = matchMedia('(prefers-reduced-motion: reduce)')
let timer:number|undefined

function reveal() {
  clearTimeout(timer)
  destination.hidden = false
  statusLine.textContent = 'Packaged reconstruction node available. Choose whether to open it.'
}

if (media.matches) reveal()
else timer = window.setTimeout(reveal, 6000)
media.addEventListener('change',event=>{if(event.matches) reveal()})
