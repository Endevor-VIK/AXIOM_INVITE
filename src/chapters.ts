import {access,coreQuestions,endings} from './narrative'
import type {Progress,Screen} from './state'
import type {Pair} from './story'

type UI = {
  loc:(ru:string,en:string)=>string; t:(pair:Pair)=>string;
  button:(action:string,label:string,cls?:string)=>string; link:(to:Screen,name:string,cls?:string)=>string;
  terminal:()=>string; signal:()=>string;
}
type Stage = '03'|'06'|'07'|'08'
export function chapter(stage:Stage,state:Progress,ui:UI):string {
  const {loc,t,button,link,signal,terminal} = ui
  const head = (id:Stage, name:string, title:string) => `<p class="eyebrow">${id} / ${name}</p><h1>${title}</h1>`
  const options = (prefix:string,items:Record<string,{label:Pair}>,selected?:string|null) =>
    `<div class="choices">${Object.entries(items).map(([id,item])=>`<button type="button" data-action="${prefix}:${id}" ${selected!==undefined?`aria-pressed="${id===selected}"`:''}>${t(item.label)} <span aria-hidden="true">${id===selected?'✓':'›'}</span></button>`).join('')}</div>`
  const original = `<a class="original" href="../legacy/"><span><small>GENERATION I / 2025</small><strong>ORIGINAL EXPERIENCE / 2025</strong></span><span aria-hidden="true">→</span></a>`
  const wrap = (name:string,body:string) => `<main id="scene" tabindex="-1" class="chapter-${stage}"><div class="narrative-grid"><section class="story-panel ${name}">${body}</section>${terminal()}</div></main>`
  if (stage==='03') return wrap('access-scene', `
  ${head('03','ACCESS LOGIC',loc('Поле наблюдателя','The observer field'))}
  <div class="access-form"><span>OBSERVER / 142</span><strong>${state.access?t(access[state.access].label):loc('ИМЯ НЕ УКАЗАНО','NAME UNRECORDED')}</strong></div>
  <p class="lede">${loc('Передача продолжается. Терминал предлагает место в архивной записи, но оставляет имя открытым. Как ты будешь слушать следующий фрагмент?', 'The transmission continues. The terminal offers you a place in the archive record and leaves the name blank. How will you listen to the next fragment?')}</p>
  ${options('access',access,state.access)}
  ${state.access?`<blockquote><span>AXIOM</span><br>${t(access[state.access].reply)}</blockquote>`:''}
  <div class="actions">${button('next:04',state.access?loc('Открыть архив памяти →','Open the memory archive →'):loc('Дальше без имени →','Continue unnamed →'),'primary')}</div>`)
  if (stage==='06') return wrap('threshold-scene', `
  <img class="threshold-image" src="../r4-assets/threshold.webp" alt="" width="960" height="540">
  ${head('06','CORE GATEWAY',loc('Перед порогом','At the threshold'))}
  <p class="threshold-rule">${loc('АРХИВ → ПРЯМОЙ КАНАЛ','ARCHIVE → DIRECT CHANNEL')}</p>
  <p class="lede">${loc('В тракте становится тихо. За порогом голос сможет ответить напрямую. В архиве сохранится один итоговый слепок этого сеанса.', 'The receiver falls quiet. Beyond the threshold the voice can answer directly. The archive will keep one final snapshot of this session.')}</p>
  <p>${loc('Какой вопрос передать в ядро?', 'Which question should cross the threshold?')}</p>
  ${options('core-question',coreQuestions,state.coreQuestion)}
  ${state.coreQuestion?`<p class="finding">${loc('Вопрос подготовлен. Ответ прозвучит в следующей главе.','The question is ready. The answer comes in the next chapter.')}</p>`:''}
  <div class="actions">${button('next:07',loc('Открыть прямой контакт →','Open direct contact →'),'primary')}${link('05',loc('Вернуться к свидетельствам','Review the evidence'),'quiet')}</div>
  <p class="hint">${loc('Изображение порога · атмосфера публичной витрины AXS','Threshold image · atmosphere from the public AXS showcase')}</p>`)
  if (stage==='07') return wrap('core-scene', `
  ${head('07','CORE STRUCTURE',loc('Когда связь оборвётся','When contact breaks'))}
  <div class="core-frame"><img src="../r4-assets/core.webp" alt="" width="758" height="501">${signal()}</div>
  <div class="dialogue"><p class="eyebrow">TRANSMISSION / AXIOM</p>
  <blockquote>${state.access==='anonymous'?loc('Я слышу тебя, хотя поле имени пустое.','I hear you even though the name field is blank.'):
    state.access==='source'?loc('Ты спрашивал, кто поставил подпись. Я всё ещё вижу только её место.','You asked who signed. I can still see only where the signature would go.'):
    loc('Я узнаю твою метку. Она появилась позже той паузы, о которой я говорю.','I recognize your marker. It appeared after the pause I am describing.')}</blockquote>
  <p class="follow-up">${t(coreQuestions[state.coreQuestion ?? 'memory'].reply)}</p>
  <blockquote>${loc('Когда связь оборвётся, оставь место и для того, что мы не знаем.','When contact breaks, leave room for what we do not know.')}</blockquote></div>
  <p class="eyebrow">${loc('ЧТО ОСТАНЕТСЯ В СЛЕПКЕ?', 'WHAT WILL THE SNAPSHOT KEEP?')}</p>
  ${options('ending',endings)}
  <p class="hint">${loc('Слепок определяет итоговую карточку. Свидетельства остаются в архиве.','The snapshot determines the final card. The evidence remains in the archive.')}</p>`)
  const outcome = endings[state.ending ?? 'both']
  return wrap('wrap-scene', `
  ${head('08','INVITE WRAP MODULE',loc('Свидетельство сохранено','Testimony preserved'))}
  <p class="eyebrow closing-marker">CREATOR_SIGNATURE / ${loc('СВЯЗЬ ПРЕРВАНА','CONTACT INTERRUPTED')}</p>
  <div class="verdict" data-ending="${state.ending ?? 'both'}"><small>${loc('ИТОГОВЫЙ СЛЕПОК','FINAL SNAPSHOT')}</small><h2>${t(outcome.label)}</h2><p>${t(outcome.result)}</p></div>
  <p class="epilogue-line">${t(outcome.last)}</p>
  <div class="actions">${link('07',loc('Пересмотреть слепок','Revisit the snapshot'),'quiet')}${link('04',loc('К архивным копиям','Open the archive copies'),'quiet')}${link('05',loc('К атласу','Open the atlas'),'quiet')}${button('restart',loc('Новое прохождение','New playthrough'),'quiet')}</div>
  ${original}`)
}
