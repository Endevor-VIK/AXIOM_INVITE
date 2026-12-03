import {questions, dossiers, type Locale, type Question, type ObjectId} from './story'
import {access, chapterIds, coreQuestions, endings, events, type Access, type Chapter, type CoreQuestion, type Ending} from './narrative'

export type Screen = Chapter | 'memory' | 'graph'
export const SAVE = 'axiom-invite.r3.v1'
export const JOURNAL_LIMIT = 120
export type Pulse = 'idle'|'archive'|'rupture'
export type JournalId = keyof typeof events | `question:${Question}` | `object:${ObjectId}` | `ending:${Ending}`
export type Turn = {id:Question; kind:'ask'|'follow'}
export type Progress = {
  checkpoint:Chapter; locale:Locale; skip:boolean; audio:boolean; compared:boolean; anomaly:boolean;
  boot:boolean; selected:Question|null; dialogue:Turn[]; legacyOrder:boolean; journal:JournalId[];
  pulse:Pulse; access:Access|null; coreQuestion:CoreQuestion|null; ending:Ending|null;
}
const fresh = ():Progress => ({
  checkpoint:'00', locale:'ru', skip:false, audio:false, compared:false, anomaly:false, boot:false, selected:null,
  dialogue:[], legacyOrder:false, journal:[], pulse:'idle', access:null, coreQuestion:null, ending:null,
})
export function newRun(previous:Progress):Progress {
  return {...fresh(), locale:previous.locale, skip:previous.skip, audio:previous.audio}
}
const owner = (record:object,value:unknown): value is string => typeof value === 'string' && Object.hasOwn(record,value)
function journalId(value:unknown): value is JournalId {
  if (typeof value !== 'string') return false
  if (Object.hasOwn(events,value)) return true
  const [type,id,...rest] = value.split(':')
  return rest.length===0 && (type==='question' && questions.includes(id as Question) ||
    type==='object' && owner(dossiers,id) || type==='ending' && owner(endings,id))
}
function savedTurn(value:unknown): value is Turn {
  if (value===null || typeof value!=='object' || !('id' in value) || !('kind' in value)) return false
  return questions.includes(value.id as Question) && (value.kind==='ask' || value.kind==='follow')
}
export function readProgress():Progress {
  try {
    const data = JSON.parse(localStorage.getItem(SAVE) ?? '{}')
    if (!data || typeof data!=='object') return fresh()
    const before:Turn[] = []
    if (!Array.isArray(data.dialogue) && Array.isArray(data.asked)) {
      for (const id of questions.filter(key=>data.asked.includes(key))) {
        before.push({id,kind:'ask'})
        if (Array.isArray(data.follow) && data.follow.includes(id)) before.push({id,kind:'follow'})
      }
    }
    const ending = owner(endings,data.ending) ? data.ending as Ending : null
    const checkpoint = chapterIds.includes(data.checkpoint) ? data.checkpoint as Chapter : '00'
    return {
      checkpoint:checkpoint==='08' && !ending ? '07' : checkpoint, ending,
      locale:data.locale==='en'?'en':'ru', skip:data.skip===true, audio:data.audio===true,
      compared:data.compared===true, anomaly:data.anomaly===true, boot:data.boot===true,
      selected:questions.includes(data.selected)?data.selected:null,
      dialogue:Array.isArray(data.dialogue)?data.dialogue.filter(savedTurn).slice(-JOURNAL_LIMIT):before,
      legacyOrder:data.legacyOrder===true || before.length>0,
      journal:Array.isArray(data.journal)?data.journal.filter(journalId).slice(-JOURNAL_LIMIT):[],
      pulse:data.pulse==='archive'||data.pulse==='rupture'?data.pulse:'idle',
      access:owner(access,data.access)?data.access as Access:null,
      coreQuestion:owner(coreQuestions,data.coreQuestion)?data.coreQuestion as CoreQuestion:null,
    }
  } catch { return fresh() }
}
export function writeProgress(progress:Progress):boolean {
  try { localStorage.setItem(SAVE,JSON.stringify(progress)); return true } catch { return false }
}
