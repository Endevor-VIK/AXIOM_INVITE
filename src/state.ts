import {questions, type Locale, type Question} from './story'

export type Screen = '00' | '01' | '02' | 'memory' | 'graph'
export const SAVE = 'axiom-invite.r3.v1'
export const defaults = {checkpoint:'00' as '00'|'01'|'02', locale:'ru' as Locale, skip:false, compared:false, anomaly:false, boot:false, selected:null as Question|null, asked:[] as Question[], follow:[] as Question[]}
export type Progress = typeof defaults
export function readProgress(): Progress {
  try {
    const data = JSON.parse(localStorage.getItem(SAVE) ?? '{}')
    const valid = (value:unknown): Question[] => Array.isArray(value) ? questions.filter(key => value.includes(key)) : []
    return { checkpoint: ['00','01','02'].includes(data.checkpoint) ? data.checkpoint : '00',
      locale: data.locale === 'en' ? 'en' : 'ru', skip: data.skip === true, compared: data.compared === true,
      anomaly: data.anomaly === true, boot: data.boot === true, selected: questions.includes(data.selected) ? data.selected : null, asked:valid(data.asked), follow:valid(data.follow) }
  } catch { return {...defaults} }
}
export function writeProgress(progress:Progress):boolean {
  try { localStorage.setItem(SAVE,JSON.stringify(progress)); return true } catch { return false }
}
