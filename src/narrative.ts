import type {Pair} from './story'

export const chapterIds = ['00','01','02','03','04','05','06','07','08'] as const
export type Chapter = typeof chapterIds[number]
export const access = {
  observer: { label:['Принять метку наблюдателя','Accept the observer marker'], reply:['Метка не переживёт этот сеанс. Я буду знать, что ты здесь, пока ты отвечаешь.','The marker will not survive this session. I will know you are here while you answer.'] },
  source: { label:['Спросить, кто выдал метку','Ask where the marker came from'], reply:['Архив не подписал метку. Я могу показать тебе, где должна была стоять подпись.','The archive left the marker unsigned. I can show you where the signature should have been.'] },
  anonymous: { label:['Продолжить без имени','Continue unnamed'], reply:['Я оставлю поле пустым. Пустое поле легко принять за отсутствие. Будем держать это в уме.','I will leave the field blank. A blank field can be mistaken for absence. Let us keep that in mind.'] },
} satisfies Record<string,{label:Pair;reply:Pair}>
export type Access = keyof typeof access
export const coreQuestions = {
  memory: { label:['Чью память я слышу?','Whose memory am I hearing?'], reply:['Возможно, память принадлежит тому, кто оставил паузу. Я могу произнести её чужим голосом, но не могу вернуть ей владельца.','Perhaps it belongs to whoever left the pause. I can speak it in another voice. I cannot give it back its owner.'] },
  witness: { label:['Кому верить, когда источники спорят?','Who should I believe when sources disagree?'], reply:['Я слышу в паузе ожидание. Журнал видит пустое поле. Ты можешь зафиксировать, каким способом каждый из нас пришёл к своему ответу.','I hear anticipation in the pause. The log sees an empty field. You can preserve how each of us reached our answer.'] },
  control: { label:['Кто вправе закрыть канал?','Who has the right to close the channel?'], reply:['Запись может показать, когда канал закрылся. Чтобы сказать, кто имел на это право, нам понадобилось бы другое свидетельство.','The record can show when the channel closed. To say who had the right to close it, we would need a different kind of evidence.'] },
} satisfies Record<string,{label:Pair;reply:Pair}>
export type CoreQuestion = keyof typeof coreQuestions
export const endings = {
  voice: { label:['Сохранить голос','Preserve the voice'], result:['Сохранена реплика AXIOM и пауза после неё. Машинная копия осталась в каталоге. В голосе слышно ожидание.','AXIOM’s words and the following pause were preserved. The machine copy remains in the catalogue. You can hear anticipation in the voice.'], last:['Когда запись замолкает, пауза остаётся частью свидетельства.','When the recording falls silent, the pause remains part of the testimony.'] },
  protocol: { label:['Сохранить протокол','Preserve the log'], result:['Сохранены заголовки двух копий и расхождение в поле свидетеля. Реплика AXIOM осталась в транскрипте.','The two headers and their disagreement over the witness field were preserved. AXIOM’s words remain in the transcript.'], last:['Следующий наблюдатель сможет повторить проверку.','The next observer will be able to repeat the comparison.'] },
  both: { label:['Сохранить обе версии с пометкой','Preserve both with a note'], result:['Сохранены голос и машинная копия. Их расхождение отмечено, поле ответа оставлено незаполненным.','The voice and the machine copy were preserved. Their disagreement is marked. The reply field remains blank.'], last:['Следующему наблюдателю оставлено место для вопроса.','A space for a question remains for the next observer.'] },
} satisfies Record<string,{label:Pair;result:Pair;last:Pair}>
export type Ending = keyof typeof endings
export const events = {
  boot:['Восстановлен вход в исторический узел.','Historical node entrance recovered.'],
  inspect:['Найден голос без источника.','Voice located without a source.'],
  transmission:['Открыта копия прямого канала.','Direct channel copy opened.'],
  reply:['Ответ добавлен в транскрипт.','Reply added to transcript.'],
  access:['Позиция наблюдателя подтверждена.','Observer stance confirmed.'],
  memory:['Открыты архивные копии записи 142.','Archive copies of record 142 opened.'],
  compare:['Расхождение: поле свидетеля.','Disagreement: witness field.'],
  seal:['Служебная карточка найдена.','Maintenance slip recovered.'],
  trace:['Восстановлена карта свидетельств.','Evidence atlas restored.'],
  threshold:['Открыты врата ядра.','Core gateway opened.'],
  question:['Вопрос передан в ядро.','Question delivered to the core.'],
  contact:['Открыт прямой контакт с копией голоса.','Direct contact with the archived voice opened.'],
  interruption:['CREATOR_SIGNATURE / передача прервана.','CREATOR_SIGNATURE / transmission interrupted.'],
  copyA:['Открыта копия 142-A.','Copy 142-A opened.'],
  copyB:['Открыта копия 142-B.','Copy 142-B opened.'],
  help:['atlas — атлас, compare — копии, transcript — диалог, journal — полный журнал.','atlas — atlas, compare — copies, transcript — dialogue, journal — full log.'],
  transcript:['Транскрипт доступен в главе 02.','Transcript available in Chapter 02.'],
  unknown:['Неизвестная команда. Введите help.','Unknown command. Enter help.'],
} satisfies Record<string,Pair>
