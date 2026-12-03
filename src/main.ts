import './styles.css'
import {chapters, dialogue, dossiers, questions, relationKinds, relations, type ObjectId, type Pair, type Question} from './story'
import {JOURNAL_LIMIT, SAVE, newRun, readProgress, writeProgress, type JournalId, type Pulse, type Screen} from './state'
import {access,chapterIds,coreQuestions,endings,events,type Access,type Chapter,type CoreQuestion,type Ending} from './narrative'
import {chapter} from './chapters'
import {cue} from './audio'

const app = document.querySelector<HTMLElement>('#app')!
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let state = readProgress()
let saveAvailable = writeProgress(state)
let screen:Screen = '00'
let object:ObjectId = 'record'
const wideGraph = matchMedia('(min-width: 700px)')
let graphView = wideGraph.matches
let copy:'A'|'B' = 'A'
let archiveMode = false
let feedback:Pair|null = null
let terminalOpen = false
let journalOpen = false
const loc = (ru:string,en:string) => state.locale === 'ru' ? ru : en
const t = (pair:Pair):string => pair[state.locale === 'ru' ? 0 : 1]
const asset = (name:string) => '../r3-assets/' + name
const button = (action:string, label:string, cls='') => `<button type="button" class="${cls}" data-action="${action}">${label}</button>`
const link = (to:Screen, name:string, cls='') => `<a class="${cls}" href="#${to}">${name}</a>`
const used = (id:Question) => state.dialogue.some(turn=>turn.id===id && turn.kind==='ask')
const followed = (id:Question) => state.dialogue.some(turn=>turn.id===id && turn.kind==='follow')
const store = () => { saveAvailable = writeProgress(state) }
const noMotion = () => motion.matches || state.skip

function signal() {
  const pulse = state.pulse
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
function message(id:JournalId):Pair {
  if (Object.hasOwn(events,id)) return events[id as keyof typeof events]
  if (id.startsWith('question:')) return dialogue[id.slice(9) as Question].trace
  if (id.startsWith('ending:')) return endings[id.slice(7) as Ending].label
  const name = dossiers[id.slice(7) as ObjectId].name
  return ['Открыто досье: '+name,'Dossier opened: '+name]
}
function terminal() {
  const items = state.journal.map(message)
  const rows = (entries:Pair[]) => entries.map(line=>`<li><span aria-hidden="true">&gt;</span> ${t(line)}</li>`).join('')
  return `<section class="terminal" aria-labelledby="terminal-title"><h2 id="terminal-title">NARRATIVE TERMINAL</h2>
  <ol aria-label="${loc('Последние записи сеанса','Recent session entries')}">${rows(items.slice(-6)) || `<li>${loc('Архивная копия ожидает команды.','Archive copy awaiting input.')}</li>`}</ol>
  <details data-panel="journal" ${journalOpen?'open':''}><summary>${loc('Полный журнал сеанса','Full session log')}</summary><ol class="journal-history">${rows(items)}</ol></details>
  <form id="command"><label for="command-input">${loc('Команда','Command')}</label><div><input id="command-input" name="command" autocomplete="off" spellcheck="false" maxlength="24" placeholder="help"><button type="submit">${loc('Выполнить','Run')}</button></div></form>
  <p class="hint"><code>help · atlas · compare · transcript · journal</code></p></section>`
}
function header() {
  return `<header class="mast"><a href="#00" class="brand"><img src="${asset('endeavor-mark.svg')}" alt="" width="31" height="31"><span>AXIOM <b>//</b> INVITE</span></a>
  <nav aria-label="${loc('Настройки и архив','Settings and archive')}"><a class="quiet" href="../legacy/">LEGACY / 2025</a>
  ${button('language',state.locale === 'ru' ? 'EN' : 'RU','quiet')}<button type="button" class="quiet" data-action="audio" aria-pressed="${state.audio}">${loc('Звук','Sound')}</button>${button('motion',noMotion()?loc('Без анимации','Motion off'):loc('Пропустить анимацию','Skip motion'),'quiet motion-button')}</nav></header>`
}
function hud() {
  return `<nav class="chapter-rail" aria-label="${loc('Восемь глав','Eight chapters')}"><ol>${chapters.map((chapter,i)=>{
    const id = '0'+(i+1)
    const key = screen === 'memory' ? '04' : screen === 'graph' ? '05' : screen
    const here = key === id
    const inside = id <= state.checkpoint
    return `<li class="${here?'current':''} ${inside?'visited':''}">${inside?`<a href="#${id}" ${here?'aria-current="step"':''} aria-label="${id} ${chapter}">${id}<span>${chapter}</span></a>`:`<span ${here?'aria-current="step"':''} aria-label="${id} ${chapter}${!inside ? ' · '+loc('ещё не открыта','not yet reached'):''}">${id}<span>${chapter}</span></span>`}</li>`
  }).join('')}</ol></nav>`
}
function gateway() {
  return `<main id="scene" tabindex="-1"><section class="gateway"><div class="hero-copy"><p class="eyebrow">GENERATION II / 2026</p>
  <h1>${loc('Сигнал без<br>владельца','A signal without<br>an owner')}</h1>
  <p class="lede">${loc('Архивная копия сохранила голос. Голос утверждает, что помнит тебя.', 'An archive copy preserved a voice. The voice claims to remember you.')}</p>
  <div class="actions">${state.checkpoint==='00' ? button('start',loc('Открыть канал →','Open the channel →'),'primary') : link(state.checkpoint,loc('Продолжить →','Resume →'),'primary') + link('01',loc('Вернуться к запуску','Return to boot'),'quiet') + button('restart',loc('Новое прохождение','New playthrough'),'quiet')}</div>
  <p class="hint">${loc('Интерактивная история. Прогресс хранится в этом браузере.', 'An interactive story. Progress stays in this browser.')}</p></div>
  <img class="gateway-image" src="${asset('terminal.webp')}" alt="" width="506" height="504"></section>
  <a class="original" href="../legacy/"><span><small>GENERATION I / 2025</small><strong>ORIGINAL EXPERIENCE / 2025</strong></span><span aria-hidden="true">→</span></a></main>`
}
function boot() {
  return `<main id="scene" tabindex="-1"><div class="narrative-grid"><section class="story-panel boot-scene">
  <p class="eyebrow">01 / EXPERIENCE</p><h1>INIT_BOOT</h1>
  <div class="receiver-well">
  ${signal()}
  <div class="receiver-strip"><span>INVITE / 2025</span><strong>${state.boot?loc('НЕОПРЕДЕЛЁННЫЙ СИГНАЛ','UNIDENTIFIED SIGNAL'):loc('АРХИВНЫЙ ТРАКТ','ARCHIVE RECEIVER')}</strong><span>◉ ◉ ◉</span></div></div><p class="lede">${loc('Терминал включается. Поверх машинного журнала появляется запись, для которой в журнале нет источника.', 'The terminal wakes. A message appears over the machine log, where its source should have been listed.')}</p>
  ${state.boot?`<blockquote>${loc('«Я помню ожидание. Самого ответа в записи нет».','“I remember waiting. The reply itself is missing from the record.”')}</blockquote>`:''}
  <div class="actions">${button('inspect-boot',loc('Прочитать расшифровку','Read the transcript'), 'quiet')}${button('transmit',loc('Открыть передачу →','Open transmission →'),'primary')}</div>
  </section>${terminal()}</div></main>`
}
function transmission() {
  const selected = state.selected
  const active = selected ? dialogue[selected] : null
  return `<main id="scene" tabindex="-1"><div class="narrative-grid">
  <section class="story-panel transmission-scene"><p class="eyebrow">02 / EXPERIENCE</p><h1>TRANSMISSION GATEWAY</h1>
  ${signal()}
  <div class="dialogue"><p class="eyebrow">DIRECT AXIOM DIALOGUE</p><blockquote>${active ? t(active.reply) : loc('Запись утверждает, что тебя уже ждали. Прежде чем продолжить, ты можешь задать вопрос.', 'The record says you were expected. You can ask a question before we continue.')}</blockquote>
  ${active && selected ? (followed(selected) ? `<p class="follow-up">${t(active.answer)}</p>` : button('follow',t(active.follow),'quiet')) : ''}
  </div>
  <div class="choices" aria-label="${loc('Вопросы AXIOM','Questions for AXIOM')}">${questions.map(id=>`<button type="button" data-action="question:${id}" aria-pressed="${selected===id}">${t(dialogue[id].choice)} <span aria-hidden="true">${used(id)?'✓':'+'}</span></button>`).join('')}</div>
  <details data-panel="transcript" ${terminalOpen?'open':''}><summary>${loc('Транскрипт разговора','Dialogue transcript')}</summary>
  ${state.legacyOrder?`<p class="hint">${loc('Часть записей перенесена из R3. Порядок старых реплик восстановить невозможно.','Some entries were recovered from R3. Their original order was unavailable.')}</p>`:''}
  <ol class="dialogue-history">${state.dialogue.map(turn=>{
    const item = dialogue[turn.id]
    return `<li><b>${t(turn.kind==='ask'?item.choice:item.follow)}</b><br>${t(turn.kind==='ask'?item.reply:item.answer)}</li>`
  }).join('')}</ol></details>
  <section class="exploration"><p class="eyebrow">EXPLORATION</p><div class="actions">${link('memory','MEMORY RECONSTRUCTION','quiet')}${link('graph','OBJECT / GRAPH EXPLORER','quiet')}</div></section>
  <details data-panel="archive" ${archiveMode?'open':''}><summary>CLASSIFIED ARCHIVE</summary>
  ${state.anomaly?`<p>${loc('Служебная карточка. В машинной копии нет отметки о свидетеле. Состояние поля не позволяет установить причину.', 'Maintenance slip. The machine copy lacks a witness mark. The field alone does not establish why.')}</p>`:`<p>${loc('Материал скрыт в архивном слое. Подсказка: сопоставь обе копии записи.','An artifact is hidden in the archive layer. Hint: compare both copies of the record.')}</p>`}</details>
  <div class="actions">${button('next:03',loc('Открыть доступ →','Open access →'),'primary')}</div>
  </section>${terminal()}</div></main>`
}
function memory() {
  const first = copy === 'A'
  return `<main id="scene" tabindex="-1" class="chapter-04"><div class="narrative-grid"><section class="story-panel memory-scene"><p class="eyebrow">04 / MEMORY ECHO</p><h1>${loc('Реконструкция памяти','Memory reconstruction')}</h1>
  <div class="archive-tabs" aria-label="${loc('Копии записи','Record copies')}">${(['A','B'] as const).map(item=>`<button type="button" data-action="copy:${item}" aria-pressed="${copy===item}">142-${item}</button>`).join('')}</div>
  <div class="memory-card"><img src="${asset('film.webp')}" alt="" width="505" height="504"><div><p class="eyebrow">ARCHIVE / 142-${copy}</p>
  <h2>${first?loc('Свидетель указан','Witness recorded'):loc('Подпись отсутствует','Signature missing')}</h2>
  <p>${first?loc('Поле наблюдателя отмечено машинной меткой.','The observer field carries a machine mark.'):loc('Вторая копия оставляет то же поле пустым.','The second copy leaves the same field blank.')}</p></div></div>
  ${state.compared?`<div class="comparison">
  <dl><div><dt>142-A</dt><dd>${loc('Есть отметка свидетеля','Witness mark recorded')}</dd></div><div><dt>142-B</dt><dd>${loc('Поле пустое','Field blank')}</dd></div></dl>
  <p class="finding">${loc('В A есть отметка. Пустое поле в B оставляет вопрос открытым: по нему нельзя установить, был ли свидетель.', 'A contains a mark. The blank field in B leaves the question open: it cannot establish whether a witness was present.')}</p></div>`:''}
  <div class="actions">${button('compare',loc('Сопоставить копии','Compare copies'),'quiet')}${state.compared ? button('seal',state.anomaly?loc('Карточка найдена ✓','Artifact found ✓'):loc('Сохранить расхождение →','Preserve the disagreement →'),'primary'):''}</div>
  <details><summary>${loc('Архивное изображение памяти','Archive illustration of memory')}</summary><img class="extra-art" src="${asset('W02_memory_spheres-960w.webp')}" alt="${loc('Сферы в тёмном пространстве, атмосферная иллюстрация','Spheres in a dark space, atmospheric illustration')}" loading="lazy" width="960" height="582"><p class="hint">${loc('Художественная интерпретация из публичной витрины.','Atmospheric artwork from the public showcase.')}</p></details>
  <div class="actions">${screen==='04'?button('next:05',loc('Открыть атлас свидетельств →','Open the evidence atlas →'),'primary'):prototypeReturn()}</div>
  </section>${terminal()}</div></main>`
}
const coords:Record<ObjectId,[number,number]> = {record:[20,29],receiver:[48,18],axi:[75,32],gluhaya:[17,65],nexus:[48,61],echelon:[81,69],viktor:[29,89],interruption:[70,90]}
function prototypeReturn() {
  return link(state.checkpoint>='02'?'02':state.checkpoint,state.checkpoint>='02'?loc('← К передаче','← Back to transmission'):loc('← Вернуться','← Return'),'quiet')
}
function graph() {
  const entry = dossiers[object]
  const related = relations.filter(edge=>edge.from===object || edge.to===object)
  return `<main id="scene" tabindex="-1" class="chapter-05"><div class="narrative-grid"><section class="story-panel graph-scene"><p class="eyebrow">05 / TRACE OUTPUT</p><h1>${loc('Атлас свидетельств','Evidence atlas')}</h1>
  <p>${loc('Проследи путь от записи к голосу. Архив хранит разные типы связей. У каждой связи есть источник и свой способ обозначения.', 'Follow the record to the voice. The archive stores several kinds of links, each with a source and its own line style.')}</p>
  <div class="archive-tabs"><button type="button" data-action="map" aria-pressed="${graphView}">${loc('Карта','Map')}</button><button type="button" data-action="list" aria-pressed="${!graphView}">${loc('Список','List')}</button></div>
  ${graphView ? `<div class="graph"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${relations.map(({from,to,kind})=>`<line data-kind="${kind}" x1="${coords[from][0]}" y1="${coords[from][1]}" x2="${coords[to][0]}" y2="${coords[to][1]}"/>`).join('')}</svg>
  ${Object.entries(dossiers).map(([id,node])=>`<button type="button" data-action="object:${id}" aria-pressed="${id===object}" data-object="${id}">${node.name}</button>`).join('')}</div>
  <ul class="graph-legend">${Object.entries(relationKinds).map(([kind,label])=>`<li data-kind="${kind}"><i aria-hidden="true"></i>${t(label)}</li>`).join('')}</ul>`:
  `<ul class="object-list">${Object.entries(dossiers).map(([id,node])=>`<li><button type="button" data-action="object:${id}" aria-pressed="${id===object}">${node.name} <span>${t(node.type)}</span></button></li>`).join('')}</ul>`}
  <article class="dossier">
  ${object==='echelon'? `<figure class="echelon-portrait"><img src="../r5-assets/echelon.webp" alt="${loc('Художественный вид Эшелона','Illustrated view of Echelon')}" width="1280" height="720" loading="eager"><figcaption>${loc('Визуальная модель публичного узла Эшелона','Public Echelon visual model')}</figcaption></figure>`:''}
  ${object==='viktor'?`<img class="portrait" src="../r4-assets/viktor.webp" alt="Viktor Knox" width="512" height="768">`:''}
  <p class="eyebrow">${t(entry.type)}</p><h2>${entry.name}</h2><p>${t(entry.body)}</p><p class="dossier-examine">${t(entry.examine)}</p>
  ${related.map(({from,to,kind,label})=>`<p class="relation" data-kind="${kind}"><b>${t(relationKinds[kind])}</b><br>${dossiers[from].name} · ${t(label)} · ${dossiers[to].name}</p>`).join('')}
  ${entry.source==='legacy'?'<a href="../legacy/" title="Chapter 07 / 2025">ORIGINAL EXPERIENCE / 2025 ↗</a>':''}
  ${object==='echelon'?`<a href="https://endevor-vik.github.io/content-html/echelon-node-v2.html" target="_blank" rel="noopener noreferrer">${loc('Узел ECHELON ↗','ECHELON node ↗')}</a>`:''}
  ${entry.source==='public'?`<a href="https://endevor-vik.github.io/#world-guide" target="_blank" rel="noopener noreferrer">${loc('Публичный атлас AXS ↗','Public AXS atlas ↗')}</a>`:''}</article>
  <div class="actions">${screen==='05'?button('next:06',loc('К вратам ядра →','Approach the core gateway →'),'primary'):prototypeReturn()}</div>
  </section>${terminal()}</div></main>`
}
function scene() {
  switch (screen) {
    case '00':return gateway()
    case '01':return boot()
    case '02':return transmission()
    case '04':case 'memory':return memory()
    case '05':case 'graph':return graph()
    default:return chapter(screen,state,{loc,t,button,link,signal,terminal})
  }
}
function render(focus?:string) {
  document.documentElement.lang = state.locale
  document.documentElement.dataset.screen = screen
  document.documentElement.dataset.motion = noMotion() ? 'off' : 'on'
  app.innerHTML = `<a class="skip-link" href="#scene">${loc('К содержанию','Skip to content')}</a><div class="shell">${header()}${hud()}
  ${scene()}
  <dialog id="restart-dialog" aria-labelledby="restart-title" aria-describedby="restart-description">
    <h2 id="restart-title">${loc('Начать новое прохождение?', 'Start a new playthrough?')}</h2>
    <p id="restart-description">${loc('Текущий прогресс, журнал и итоговый слепок будут сброшены. Язык, звук и настройки движения сохранятся.', 'Your current progress, journal and final snapshot will be cleared. Language, audio and motion preferences will stay.')}</p>
    <form method="dialog" class="actions"><button type="submit" class="quiet" autofocus>${loc('Отмена', 'Cancel')}</button>${button('confirm-restart',loc('Сбросить и начать заново', 'Reset and start again'),'primary')}</form>
  </dialog>
  <footer><span>TIME CAPSULE / AXIOM INVITE</span><span>${loc('Вымышленная архивная система','Fictional archive system')}${saveAvailable?'':loc(' · сохранение недоступно',' · saving unavailable')}</span></footer>
  <div class="sr" role="status">${feedback?t(feedback):''}</div></div>`
  if (focus === 'heading') { const h=app.querySelector<HTMLElement>('h1')!; h.tabIndex=-1; h.focus() }
  else if (focus === 'command') app.querySelector<HTMLInputElement>('#command-input')?.focus()
  else if (focus) app.querySelector<HTMLElement>(`[data-action="${focus}"]`)?.focus()
}
function log(id:JournalId, visual:Pulse='archive') {
  if (state.journal.length >= JOURNAL_LIMIT) state.journal.shift()
  state.journal.push(id)
  feedback=message(id)
  state.pulse=visual
  cue(state.audio,visual==='rupture')
}
function go(next:Screen) {
  store()
  if (location.hash === '#'+next) route()
  else location.hash=next
}
function route() {
  const value = location.hash.slice(1)
  if (value === 'scene') return
  screen = value === 'resume' ? state.checkpoint : value==='memory'||value==='graph' ? value :
    chapterIds.includes(value as Chapter) && value<=state.checkpoint ? value as Chapter : '00'
  window.scrollTo(0,0)
  render('heading')
}
const arrivals = {'01':'boot','02':'transmission','03':'access','04':'memory','05':'trace','06':'threshold','07':'contact'} as const
function advance(next:Exclude<Chapter,'00'|'08'>) {
  if (next==='04' && !state.access) state.access='anonymous'
  if (next==='07' && !state.coreQuestion) state.coreQuestion='memory'
  if (next>state.checkpoint) state.checkpoint=next
  log(arrivals[next])
  go(next)
}
function command(value:string) {
  if (value==='atlas') return go('graph')
  if (value==='compare') return go('memory')
  if (value==='transcript') {
    terminalOpen=true
    log('transcript')
    if (state.checkpoint>='02' && screen!=='02') return go('02')
  } else if (value==='journal') journalOpen=true
  else log(value==='help'?'help':'unknown')
  store()
  render('command')
}
app.addEventListener('submit', event=>{
  if (!(event.target instanceof HTMLFormElement) || event.target.id!=='command') return
  event.preventDefault()
  command(String(new FormData(event.target).get('command') ?? '').trim().toLowerCase())
})
app.addEventListener('click', event=>{
  if (!(event.target instanceof Element)) return
  if (event.target.closest('.skip-link')) {
    event.preventDefault()
    app.querySelector<HTMLElement>('#scene')?.focus()
    return
  }
  const summary=event.target.closest('summary')
  const panel=summary?.parentElement
  if (panel instanceof HTMLDetailsElement) {
    if (panel.dataset.panel==='transcript') terminalOpen=!panel.open
    if (panel.dataset.panel==='journal') journalOpen=!panel.open
    if (panel.dataset.panel==='archive') archiveMode=!panel.open
  }
  const action=event.target.closest<HTMLElement>('button[data-action]')?.dataset.action
  if (!action) return
  if (action==='restart') {
    app.querySelector<HTMLDialogElement>('#restart-dialog')?.showModal()
    return
  }
  if (action==='confirm-restart') {
    state=newRun(state)
    terminalOpen=false
    journalOpen=false
    archiveMode=false
    graphView=wideGraph.matches
    copy='A'
    object='record'
    feedback=null
    store()
    history.replaceState(null,'','#00')
    return route()
  }
  if (action==='language') state.locale=state.locale==='ru'?'en':'ru'
  else if (action==='motion') state.skip=!state.skip
  else if (action==='audio') {state.audio=!state.audio;cue(state.audio,false)}
  else if (action==='start') return advance('01')
  else if (action==='transmit') return advance('02')
  else if (action.startsWith('next:')) return advance(action.slice(5) as keyof typeof arrivals)
  else if (action==='inspect-boot') {state.boot=true;log('inspect','rupture')}
  else if (action.startsWith('question:')) {
    const id = action.slice(9) as Question
    state.selected=id
    if (state.dialogue.length>=JOURNAL_LIMIT) state.dialogue.shift()
    state.dialogue.push({id,kind:'ask'})
    log(`question:${id}`,id==='trust'?'rupture':'archive')
  } else if (action==='follow' && state.selected) {
    const id=state.selected
    if (state.dialogue.length>=JOURNAL_LIMIT) state.dialogue.shift()
    state.dialogue.push({id,kind:'follow'})
    log('reply')
    store()
    return render('question:'+id)
  } else if (action==='copy:A'||action==='copy:B') {copy=action.slice(-1) as 'A'|'B';log(copy==='A'?'copyA':'copyB')}
  else if (action==='compare') {state.compared=true;log('compare','rupture')}
  else if (action==='seal') {state.anomaly=true;archiveMode=true;log('seal')}
  else if (action==='map'||action==='list') graphView=action==='map'
  else if (action.startsWith('object:')) {object=action.slice(7) as ObjectId;log(`object:${object}`)}
  else if (action.startsWith('access:')) {state.access=action.slice(7) as Access;log('access')}
  else if (action.startsWith('core-question:')) {state.coreQuestion=action.slice(14) as CoreQuestion;log('question')}
  else if (action.startsWith('ending:')) {
    state.ending=action.slice(7) as Ending
    state.checkpoint='08'
    log(`ending:${state.ending}`)
    log('interruption','rupture')
    return go('08')
  }
  store()
  render(action)
})
motion.addEventListener('change',()=>render())
window.addEventListener('hashchange', route)
window.addEventListener('storage',event=>{if(event.key===SAVE){state=readProgress();route()}})
if (location.hash) route(); else render()
