import './styles.css'
import {chapters, dialogue, dossiers, questions, relations, type ObjectId, type Pair, type Question} from './story'
import {defaults, readProgress, writeProgress, type Screen} from './state'

const app = document.querySelector<HTMLElement>('#app')!
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let state = readProgress()
let saveAvailable = writeProgress(state)
let screen:Screen = '00'
let selected:Question|null = state.selected
let object:ObjectId = 'record'
let graphView = matchMedia('(min-width: 700px)').matches
let copy:'A'|'B' = 'A'
let pulse = 'idle'
let archiveMode = false
let feedback:Pair|null = null
let terminalOpen = false
const lines:Pair[] = []
const loc = (ru:string,en:string) => state.locale === 'ru' ? ru : en
const t = (pair:Pair):string => pair[state.locale === 'ru' ? 0 : 1]
const asset = (name:string) => '../r3-assets/' + name
const button = (action:string, label:string, cls='') => `<button type="button" class="${cls}" data-action="${action}">${label}</button>`
const link = (to:Screen, name:string, cls='') => `<a class="${cls}" href="#${to}">${name}</a>`
const used = (id:Question) => state.asked.includes(id)
const store = () => { saveAvailable = writeProgress(state) }
const noMotion = () => motion.matches || state.skip

function signal() {
  const descriptor = pulse === 'rupture' ? loc('Расхождение','Disagreement') : pulse === 'archive' ? loc('Архивный сигнал','Archive signal') : loc('Канал AXIOM','AXIOM channel')
  return `<div class="signal" data-signal="${pulse}"><img class="signal-image" src="${asset('receiver.webp')}" width="500" height="504" alt=""><div class="gridlines"></div>
  <div class="signal-label"><span>AXIOM CORE</span><span>${descriptor}</span></div>
  <svg viewBox="0 0 640 220" aria-hidden="true">
  <path class="wave" d="M22 131H122L158 95H207 M433 148H487L529 107H616"/>
  <path class="echo" d="M31 146H153L176 123H206 M434 164H505L546 124H606"/>
  <circle class="orbit" cx="320" cy="111" r="95"/><circle class="ring" cx="320" cy="111" r="73"/>
  <circle class="inner-ring" cx="320" cy="111" r="48"/>
  <path class="mark" d="M273 172L320 38L367 172 M294 117H346"/><circle class="pin" cx="320" cy="141" r="5"/>
  <circle class="pin" cx="122" cy="131" r="3"/><circle class="pin" cx="529" cy="107" r="3"/>
  </svg></div>`
}
function terminal() {
  const items = lines.length ? lines : [[loc('Архивная копия ожидает команды.', 'Archive copy awaiting input.'), ''] as Pair]
  return `<section class="terminal" aria-labelledby="terminal-title"><h2 id="terminal-title">NARRATIVE TERMINAL</h2>
  <ol aria-label="${loc('Журнал сеанса','Session transcript')}">${items.slice(-6).map(line=>`<li><span aria-hidden="true">&gt;</span> ${lines.length ? t(line) : line[0]}</li>`).join('')}</ol>
  <form id="command"><label for="command-input">${loc('Команда','Command')}</label><div><input id="command-input" name="command" autocomplete="off" spellcheck="false" maxlength="24" placeholder="help"><button type="submit">${loc('Выполнить','Run')}</button></div></form>
  <p class="hint"><code>help · atlas · compare · transcript</code></p></section>`
}
function header() {
  return `<header class="mast"><a href="#00" class="brand"><img src="${asset('endeavor-mark.svg')}" alt="" width="31" height="31"><span>AXIOM <b>//</b> INVITE</span></a>
  <nav aria-label="${loc('Настройки и архив','Settings and archive')}"><a class="quiet" href="../legacy/">LEGACY / 2025</a>
  ${button('language',state.locale === 'ru' ? 'EN' : 'RU','quiet')}${button('motion',noMotion()?loc('Без анимации','Motion off'):loc('Пропустить анимацию','Skip motion'),'quiet motion-button')}</nav></header>`
}
function hud() {
  return `<nav class="chapter-rail" aria-label="${loc('Восемь глав','Eight chapters')}"><ol>${chapters.map((chapter,i)=>{
    const id = '0'+(i+1)
    const key = screen === 'memory' ? '04' : screen === 'graph' ? '05' : screen
    const here = key === id
    const inside = (id === '01' || id === '02') && id <= state.checkpoint
    return `<li class="${here?'current':''} ${inside?'visited':''}">${inside?`<a href="#${id}" ${here?'aria-current="step"':''} aria-label="${id} ${chapter}">${id}<span>${chapter}</span></a>`:`<span ${here?'aria-current="step"':''} aria-label="${id} ${chapter}${id> '02' ? ' · '+loc('вне среза','outside slice'):''}">${id}<span>${chapter}</span></span>`}</li>`
  }).join('')}</ol></nav>`
}
function gateway() {
  return `<main id="scene" tabindex="-1"><section class="gateway"><div class="hero-copy"><p class="eyebrow">GENERATION II / 2026</p>
  <h1>${loc('Сигнал без<br>владельца','A signal without<br>an owner')}</h1>
  <p class="lede">${loc('Архивная копия сохранила голос. Голос утверждает, что помнит тебя.', 'An archive copy preserved a voice. The voice claims to remember you.')}</p>
  <div class="actions">${state.checkpoint==='00' ? button('start',loc('Открыть канал →','Open the channel →'),'primary') : link(state.checkpoint,loc('Продолжить →','Resume →'),'primary') + link('01',loc('Вернуться к запуску','Return to boot'),'quiet')}</div>
  <p class="hint">${loc('Интерактивная история. Прогресс хранится в этом браузере.', 'An interactive story. Progress stays in this browser.')}</p></div>
  <img class="gateway-image" src="${asset('terminal.webp')}" alt="" width="506" height="504"></section>
  <a class="original" href="../legacy/"><span><small>GENERATION I / 2025</small><strong>ORIGINAL EXPERIENCE</strong></span><span aria-hidden="true">→</span></a></main>`
}
function boot() {
  return `<main id="scene" tabindex="-1"><div class="narrative-grid"><section class="story-panel">
  <p class="eyebrow">01 / EXPERIENCE</p><h1>INIT_BOOT</h1>
  ${signal()}<p class="lede">${loc('Терминал включается. Поверх машинного журнала появляется запись, для которой в журнале нет источника.', 'The terminal wakes. A message appears over the machine log, where its source should have been listed.')}</p>
  ${state.boot?`<blockquote>${loc('«Я помню ожидание. Самого ответа в записи нет».','“I remember waiting. The reply itself is missing from the record.”')}</blockquote>`:''}
  <div class="actions">${button('inspect-boot',loc('Прочитать расшифровку','Read the transcript'), 'quiet')}${button('transmit',loc('Открыть передачу →','Open transmission →'),'primary')}</div>
  </section>${terminal()}</div></main>`
}
function transmission() {
  const active = selected ? dialogue[selected] : null
  return `<main id="scene" tabindex="-1"><div class="narrative-grid">
  <section class="story-panel"><p class="eyebrow">02 / EXPERIENCE</p><h1>TRANSMISSION GATEWAY</h1>
  ${signal()}
  <div class="dialogue"><p class="eyebrow">DIRECT AXIOM DIALOGUE</p><blockquote>${active ? t(active.reply) : loc('Запись утверждает, что тебя уже ждали. Прежде чем продолжить, ты можешь задать вопрос.', 'The record says you were expected. You can ask a question before we continue.')}</blockquote>
  ${active && selected ? (state.follow.includes(selected) ? `<p class="follow-up">${t(active.answer)}</p>` : button('follow',t(active.follow),'quiet')) : ''}
  </div>
  <div class="choices" aria-label="${loc('Вопросы AXIOM','Questions for AXIOM')}">${questions.map(id=>`<button type="button" data-action="question:${id}" aria-pressed="${selected===id}">${t(dialogue[id].choice)} <span aria-hidden="true">${used(id)?'✓':'+'}</span></button>`).join('')}</div>
  <details ${terminalOpen?'open':''}><summary>${loc('Транскрипт разговора','Dialogue transcript')}</summary>${questions.filter(used).map(id=>`<p><b>${t(dialogue[id].choice)}</b><br>${t(dialogue[id].reply)}${state.follow.includes(id)?'<br>'+t(dialogue[id].answer):''}</p>`).join('') || `<p>${loc('Прямая связь установлена.','Direct contact established.')}</p>`}</details>
  <section class="exploration"><p class="eyebrow">EXPLORATION / PROTOTYPE</p><div class="actions">${link('memory','MEMORY RECONSTRUCTION','quiet')}${link('graph','OBJECT / GRAPH EXPLORER','quiet')}</div></section>
  <details ${archiveMode?'open':''}><summary>CLASSIFIED ARCHIVE</summary>
  ${state.anomaly?`<p>${loc('Служебная карточка. Поле свидетеля снято с машинной копии. В этой реконструкции причина остаётся открытой.', 'Maintenance slip. The witness field is absent from the machine copy. The reason remains open in this reconstruction.')}</p>`:`<p>${loc('Материал скрыт в архивном слое. Подсказка: сопоставь обе копии записи.','An artifact is hidden in the archive layer. Hint: compare both copies of the record.')}</p>`}</details>
  <p class="hint">${loc('Здесь заканчивается сюжетный срез 00–02.', 'The playable story slice ends here at 00–02.')}</p>
  </section>${terminal()}</div></main>`
}
function memory() {
  const first = copy === 'A'
  return `<main id="scene" tabindex="-1"><div class="narrative-grid"><section class="story-panel"><p class="eyebrow">04 / MEMORY ECHO · PROTOTYPE</p><h1>${loc('Реконструкция памяти','Memory reconstruction')}</h1>
  <div class="archive-tabs" aria-label="${loc('Копии записи','Record copies')}">${(['A','B'] as const).map(item=>`<button type="button" data-action="copy:${item}" aria-pressed="${copy===item}">142-${item}</button>`).join('')}</div>
  <div class="memory-card"><img src="${asset('film.webp')}" alt="" width="505" height="504"><div><p class="eyebrow">ARCHIVE / 142-${copy}</p>
  <h2>${first?loc('Свидетель указан','Witness recorded'):loc('Подпись отсутствует','Signature missing')}</h2>
  <p>${first?loc('Поле наблюдателя отмечено машинной меткой.','The observer field carries a machine mark.'):loc('Вторая копия оставляет то же поле пустым.','The second copy leaves the same field blank.')}</p></div></div>
  ${state.compared?`<p class="finding">${loc('Только одна копия подтверждает присутствие. Обе сохранены как отдельные свидетельства.', 'Only one copy confirms a presence. Both have been preserved as separate accounts.')}</p>`:''}
  <div class="actions">${button('compare',loc('Сопоставить копии','Compare copies'),'quiet')}${state.compared ? button('seal',state.anomaly?loc('Карточка найдена ✓','Artifact found ✓'):loc('Сохранить расхождение →','Preserve the disagreement →'),'primary'):''}</div>
  <details><summary>${loc('Архивное изображение памяти','Archive illustration of memory')}</summary><img class="extra-art" src="${asset('W02_memory_spheres-960w.webp')}" alt="${loc('Сферы в тёмном пространстве, атмосферная иллюстрация','Spheres in a dark space, atmospheric illustration')}" loading="lazy" width="960" height="582"><p class="hint">${loc('Художественная интерпретация из публичной витрины.','Atmospheric artwork from the public showcase.')}</p></details>
  ${link(state.checkpoint==='02'?'02':'00',state.checkpoint==='02'?loc('← К передаче','← Back to transmission'):loc('← К началу','← Back to gateway'),'quiet back')}
  </section>${terminal()}</div></main>`
}
const coords:Record<ObjectId,[number,number]> = {record:[20,29],receiver:[48,18],axi:[75,32],gluhaya:[17,65],nexus:[48,61],echelon:[81,69],viktor:[29,89],interruption:[70,90]}
function graph() {
  const entry = dossiers[object]
  const relationsForObject = relations.filter(([a,b])=>a===object || b===object)
  return `<main id="scene" tabindex="-1"><div class="narrative-grid"><section class="story-panel"><p class="eyebrow">05 / TRACE OUTPUT · PROTOTYPE</p><h1>${loc('Атлас свидетельств','Evidence atlas')}</h1>
  <p>${loc('Архивные связи указывают на источники. Линии атласа соединяют карточки, а не физические маршруты.', 'Archive links point to sources. Atlas lines connect dossiers rather than physical routes.')}</p>
  <div class="archive-tabs"><button type="button" data-action="map" aria-pressed="${graphView}">${loc('Карта','Map')}</button><button type="button" data-action="list" aria-pressed="${!graphView}">${loc('Список','List')}</button></div>
  ${graphView ? `<div class="graph"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${relations.map(([a,b])=>`<line x1="${coords[a][0]}" y1="${coords[a][1]}" x2="${coords[b][0]}" y2="${coords[b][1]}"/>`).join('')}</svg>
  ${Object.entries(dossiers).map(([id,node])=>`<button type="button" data-action="object:${id}" aria-pressed="${id===object}" style="--x:${coords[id as ObjectId][0]}%;--y:${coords[id as ObjectId][1]}%">${node.name}</button>`).join('')}</div>`:
  `<ul class="object-list">${Object.entries(dossiers).map(([id,node])=>`<li><button type="button" data-action="object:${id}" aria-pressed="${id===object}">${node.name} <span>${t(node.type)}</span></button></li>`).join('')}</ul>`}
  <article class="dossier"><p class="eyebrow">${t(entry.type)}</p><h2>${entry.name}</h2><p>${t(entry.body)}</p>
  ${relationsForObject.map(([a,b,verb])=>`<p class="relation">${dossiers[a].name} · ${t(verb)} · ${dossiers[b].name}</p>`).join('')}
  ${object==='interruption'?'<a href="../legacy/2025/LEVEL_07_CORE_STRUCTURE.html">INVITE / 2025 ↗</a>': ''}
  ${['gluhaya','nexus','echelon','viktor'].includes(object)?`<a href="https://endevor-vik.github.io/#world-guide" target="_blank" rel="noopener noreferrer">${loc('Публичный атлас AXS ↗','Public AXS atlas ↗')}</a>`:''}</article>
  ${link(state.checkpoint==='02'?'02':'00',state.checkpoint==='02'?loc('← К передаче','← Back to transmission'):loc('← К началу','← Back to gateway'),'quiet back')}</section>${terminal()}</div></main>`
}
function render(focus?:string) {
  document.documentElement.lang = state.locale
  document.documentElement.dataset.motion = noMotion() ? 'off' : 'on'
  app.innerHTML = `<a class="skip-link" href="#scene">${loc('К содержанию','Skip to content')}</a><div class="shell">${header()}${hud()}
  ${screen==='00'?gateway():screen==='01'?boot():screen==='02'?transmission():screen==='memory'?memory():graph()}
  <footer><span>TIME CAPSULE / AXIOM INVITE</span><span>${loc('Вымышленная архивная система','Fictional archive system')}${saveAvailable?'':loc(' · сохранение недоступно',' · saving unavailable')}</span></footer>
  <div class="sr" role="status">${feedback?t(feedback):''}</div></div>`
  if (focus === 'heading') { const h=app.querySelector<HTMLElement>('h1')!; h.tabIndex=-1; h.focus() }
  else if (focus === 'command') app.querySelector<HTMLInputElement>('#command-input')?.focus()
  else if (focus) app.querySelector<HTMLElement>(`[data-action="${focus}"]`)?.focus()
}
function log(message:Pair, visual='archive') {
  if (lines.length >= 30) lines.shift()
  lines.push(message)
  feedback=message
  pulse=visual
}
function go(next:Screen) {
  if (location.hash === '#'+next) route()
  else location.hash=next
}
function route() {
  const value = location.hash.slice(1)
  if (value === 'scene') return
  screen = value === 'resume' ? state.checkpoint : value==='01' && state.checkpoint>='01' ? '01' : value==='02' && state.checkpoint==='02' ? '02' : value==='memory'||value==='graph' ? value : '00'
  if (screen==='01' && !state.boot && !lines.length) log(['Восстановлен вход в исторический узел.','Historical node entrance recovered.'])
  if (screen==='02' && !lines.length) log(['Доступна копия прямого канала.','A copy of the direct channel is available.'])
  render('heading')
}
function command(value:string) {
  const cmd = value.trim().toLowerCase()
  if (cmd==='atlas') return go('graph')
  if (cmd==='compare') return go('memory')
  if (cmd==='transcript') { terminalOpen=true; log(['Транскрипт доступен в главе 02.', 'Transcript available in Chapter 02.']); if (state.checkpoint==='02' && screen!=='02') return go('02') }
  else if (cmd==='help') log(['atlas — атлас, compare — копии, transcript — диалог.', 'atlas — atlas, compare — copies, transcript — dialogue.'])
  else log(['Неизвестная команда. Введите help.', 'Unknown command. Enter help.'])
  render('command')
}
app.addEventListener('submit', event=>{
  if (!(event.target instanceof HTMLFormElement) || event.target.id!=='command') return
  event.preventDefault()
  command(String(new FormData(event.target).get('command') ?? ''))
})
app.addEventListener('click', event=>{
  const target=event.target instanceof Element ? event.target.closest<HTMLElement>('button[data-action]') : null
  if (!target) {
    if (event.target instanceof Element && event.target.closest('.skip-link')) {event.preventDefault(); app.querySelector<HTMLElement>('#scene')?.focus()}
    return
  }
  const action=target.dataset.action!
  if (action==='language') {state.locale=state.locale==='ru'?'en':'ru'; store()}
  else if (action==='motion') {state.skip=!state.skip; store()}
  else if (action==='start') {state.checkpoint='01'; store(); return go('01')}
  else if (action==='transmit') {
    state.checkpoint='02';store();log(['Открыта копия прямого канала.','Direct channel copy opened.']); return go('02')
  }
  else if (action==='inspect-boot') {state.boot=true;store();log(['Найден голос без источника.','Voice located without a source.'],'rupture')}
  else if (action.startsWith('question:')) {
    selected=action.slice(9) as Question
    state.selected=selected
    if (!used(selected)) state.asked.push(selected)
    store();log(dialogue[selected].trace,selected==='trust'?'rupture':'archive')
  }
  else if (action==='follow' && selected) {if (!state.follow.includes(selected)) state.follow.push(selected);store();log(['Ответ добавлен в транскрипт.','Reply added to transcript.']);return render('question:'+selected)}
  else if (action==='copy:A'||action==='copy:B') {copy=action.slice(-1) as 'A'|'B';log(copy==='A'?['Открыта копия 142-A.','Copy 142-A opened.']:['Открыта копия 142-B.','Copy 142-B opened.'])}
  else if (action==='compare') {state.compared=true;store();log(['Расхождение: поле свидетеля.','Disagreement: witness field.'],'rupture')}
  else if (action==='seal') {state.anomaly=true;archiveMode=true;store();log(['Служебная карточка найдена.','Maintenance slip recovered.'])}
  else if (action==='map'||action==='list') graphView=action==='map'
  else if (action.startsWith('object:')) {object=action.slice(7) as ObjectId;const name=dossiers[object].name;log(['Открыто досье: '+name,'Dossier opened: '+name])}
  render(action)
})
motion.addEventListener('change',()=>render())
window.addEventListener('hashchange', route)
window.addEventListener('storage',e=>{if(e.key==='axiom-invite.r3.v1'){state=readProgress();selected=state.selected;render()}})
if (location.hash) route(); else render()
