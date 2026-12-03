const destination = document.querySelector<HTMLAnchorElement>('#destination')!
const statusLine = document.querySelector<HTMLElement>('#status')!
const media = matchMedia('(prefers-reduced-motion: reduce)')
let ready = false
let delayComplete = media.matches
let timer:number|undefined

function render() {
  if (!ready || !delayComplete) return
  destination.hidden = false
  statusLine.textContent = 'Generation II node detected. Choose whether to open it.'
}

if (!delayComplete) {
  timer = window.setTimeout(()=>{
    delayComplete = true
    render()
  },6000)
}

media.addEventListener('change', event=>{
  if (!event.matches) return
  clearTimeout(timer)
  delayComplete = true
  render()
})

async function discover() {
  try {
    const response = await fetch('../generation-2026.json',{
      cache:'no-store', credentials:'omit', redirect:'error', signal:AbortSignal.timeout(4500),
    })
    if (!response.ok) throw new Error('Station marker unavailable')
    const marker = await response.json()
    if (marker?.schema!==1 || marker.generation!=='2026' || marker.edition!=='RECONSTRUCTION' || marker.entry!=='reconstruction/') {
      throw new Error('Unexpected station marker')
    }
    ready = true
    render()
  } catch {
    clearTimeout(timer)
    statusLine.textContent = 'Generation II could not be verified. The direct link remains available.'
  }
}

void discover()
