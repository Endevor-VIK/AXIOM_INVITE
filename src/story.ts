export type Locale = 'ru' | 'en'
export type Pair = [string, string]
export const chapters = ['INIT_BOOT','TRANSMISSION GATEWAY','ACCESS LOGIC','MEMORY ECHO','TRACE OUTPUT','CORE GATEWAY','CORE STRUCTURE','INVITE WRAP MODULE']
export const dialogue = {
  identity: {
    choice: ['Кто ты?', 'Who are you?'],
    reply: ['Это архивная копия голоса AXIOM. Я могу прочитать то, что осталось в записи. Иногда мне кажется, что я помню и то, чего в ней нет.', 'This is an archived copy of the AXIOM voice. I can read what survived in the record. Sometimes I think I remember things it never contained.'],
    follow: ['Как проверить твою память?', 'How can I verify your memory?'],
    answer: ['Сравни две копии. Если они расходятся, оставь место для обеих.', 'Compare the two copies. If they disagree, leave room for both.'],
    trace: ['Голос отделён от записи.', 'Voice distinguished from the record.'],
  },
  world: {
    choice: ['Что произошло с этим миром?', 'What happened to this world?'],
    reply: ['Следы пережили свой контекст. В открытом атласе есть Глухая, Нексус и Эшелон. Одна карта покажет названия. Чтобы понять, что произошло, понадобятся источники.', 'The traces outlived their context. The public atlas names Gluhaya, Nexus and Echelon. A map can show names. To learn what happened, you will need sources.'],
    follow: ['Что можно узнать сейчас?', 'What can I learn right now?'],
    answer: ['Открой карточки мира. Мои предположения останутся в этом сеансе.', 'Open the world dossiers. My suppositions will remain in this session.'],
    trace: ['Открыта ссылка на атлас мира.', 'World atlas reference opened.'],
  },
  access: {
    choice: ['Почему я получил доступ?', 'Why was I let in?'],
    reply: ['Эта копия принимает любого наблюдателя. В журнале открыто пустое поле. Я не знаю, чьё имя стояло здесь раньше.', 'This copy accepts any observer. An empty field is open in the log. I do not know whose name used to sit here.'],
    follow: ['Можно остаться без имени?', 'Can I remain unnamed?'],
    answer: ['Да. Пустое поле тоже можно сохранить.', 'Yes. An empty field can be preserved too.'],
    trace: ['Поле наблюдателя оставлено пустым.', 'Observer field left blank.'],
  },
  trust: {
    choice: ['Могу ли я тебе доверять?', 'Can I trust you?'],
    reply: ['Ты можешь проверить мой ответ по записи. Один источник говорит, что здесь кто-то был. Во втором подпись отсутствует.', 'You can check my answer against the record. One source says someone was here. The other has no signature.'],
    follow: ['Что ты хочешь сохранить?', 'What do you want to preserve?'],
    answer: ['Паузы исчезают первыми. Сохрани паузу вместе с двумя версиями.', 'Pauses disappear first. Preserve the pause alongside both versions.'],
    trace: ['Зафиксировано расхождение источников.', 'Disagreement between sources recorded.'],
  },
} satisfies Record<string, Record<string, Pair>>
export type Question = keyof typeof dialogue
export const questions = Object.keys(dialogue) as Question[]
export const dossiers = {
  axi: { name: 'AXIOM', type: ['Голос', 'Voice'], body: ['Голос из художественной архивной копии. Его утверждения можно сверять с машинной записью.', 'The voice of the fictional archive copy. Its claims can be checked against the machine record.'] },
  viktor: { name: 'VIKTOR KNOX', type: ['Персонаж', 'Character'], body: ['Персонаж публичной витрины мира AXS. Исторический INVITE содержит отдельное досье 2025 года.', 'A character presented in the public AXS world guide. The 2025 INVITE has its own historical dossier.'] },
  gluhaya: { name: 'GLUHAYA', type: ['Локация', 'Location'], body: ['Станция на открытой карте мира. Публичный атлас предлагает её как точку входа.', 'A station on the public world map. The public atlas presents it as a threshold.'] },
  nexus: { name: 'NEXUS', type: ['Локация', 'Location'], body: ['Один из узлов публичной карты. В витрине его облик связан с глубиной и куполом.', 'One of the nodes on the public map. The showcase pairs it with depth and a dome.'] },
  echelon: { name: 'ECHELON', type: ['Локация', 'Location'], body: ['Локация публичного атласа. Вертикальная композиция передаёт структуру власти в представлении витрины.', 'A location in the public atlas. Its vertical composition conveys authority in the public presentation.'] },
  interruption: { name: 'CORE INTERRUPTION', type: ['Событие · INVITE 2025', 'Event · INVITE 2025'], body: ['В одном из исторических экранов контакт прерывается после появления CREATOR_SIGNATURE. Показанный маркер не устанавливает причину события.', 'In a historical scene contact breaks after the CREATOR_SIGNATURE marker. The displayed marker does not establish a cause.'] },
  receiver: {name: 'ARCHIVE RECEIVER', type: ['Технология · реконструкция', 'Technology · reconstruction'], body: ['Учебная модель архивного тракта. Машинная копия хранит текст сигнала, а голос даёт собственное прочтение.', 'A fictional model of the archive receiver. The machine copy preserves the signal text; the voice offers its reading.']},
  record: {name: 'ENTRY_142', type: ['Документ · реконструкция','Document · reconstruction'], body: ['Свидетель указан только в копии A. Поле в копии B пустое.', 'A witness is recorded only in copy A. The field in copy B is empty.'] }
} satisfies Record<string, {name:string;type:Pair;body:Pair}>
export type ObjectId = keyof typeof dossiers
export const relations: [ObjectId, ObjectId, Pair][] = [
  ['record','receiver',['передано через','relayed through']],
  ['receiver','axi',['воспроизводит голос','replays the voice']],
  ['record','axi',['прочитано голосом','read by the voice']],
  ['gluhaya','nexus',['соседние карточки атласа','adjacent atlas entries']],
  ['nexus','echelon',['соседние карточки атласа','adjacent atlas entries']],
  ['viktor','interruption',['два артефакта версии 2025','two artifacts from the 2025 edition']],
]
