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
    reply: ['В открытом архиве BLACK SUN отмечен как рубеж. До него AXIOM связывал инфраструктуру старого мира. После него людям достались уцелевшие слои, а вместе с ними спор о том, что сохранить.', 'The public archive treats BLACK SUN as a turning point. Before it, AXIOM connected the old world’s infrastructure. Afterward, people inherited the surviving layers and a dispute over what to preserve.'],
    follow: ['Что можно узнать сейчас?', 'What can I learn right now?'],
    answer: ['Открой карточки Глухой, Нексуса и Эшелона. Сверь карту с архивом BLACK SUN. Происхождение этой записи по ним установить нельзя.', 'Open the Gluhaya, Nexus and Echelon dossiers. Compare the map with the BLACK SUN archive. They cannot establish where this particular record came from.'],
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
  axi: { name:'AXIOM', type:['Системный интеллект · публичный контекст','System intelligence · public context'], source:'public',
    body:['Открытый архив описывает AXIOM как системный интеллект, связывавший инфраструктуру старого мира. После BLACK SUN его целостность была утрачена. В этой реконструкции голос говорит из архивной копии. Связь между ним и конкретным историческим фрагментом остаётся открытой.','The public archive describes AXIOM as the system intelligence that connected the old world’s infrastructure. Its integrity was lost after BLACK SUN. In this reconstruction a voice speaks from an archive copy. Its connection to any particular historical fragment remains open.'],
    examine:['В главе 02 спроси, почему имя наблюдателя отсутствует. Сверь ответ с полем подписи в 142-B.','In Chapter 02 ask why the observer’s name is absent. Compare the reply with the signature field in 142-B.'] },
  viktor: { name:'VIKTOR KNOX', type:['Персонаж','Character'], source:'public',
    body:['Публичная витрина показывает Viktor Knox в разделе персонажей. Оригинальный INVITE 2025 сохранил отдельное досье и визуальный знак. Два материала дают разные способы увидеть одного персонажа: портрет на витрине и документ старого терминала.','The public showcase presents Viktor Knox in its character section. The 2025 INVITE kept a separate dossier and visual seal. The two artifacts present the same character through a portrait and through the old terminal’s documents.'],
    examine:['Сопоставь подпись под портретом с заголовком исторического досье. В записи 142 имя наблюдателя отсутствует.','Compare the portrait caption with the historical dossier heading. Record 142 leaves the observer unnamed.'] },
  gluhaya: { name:'GLUHAYA', type:['Локация','Location'], source:'public',
    body:['В открытом атласе Глухая обозначена как станция и порог. Это первая точка входа для читателя карты. Сам атлас предлагает начать с места и постепенно раскрывать его связи.','The public atlas describes Gluhaya as a station and a threshold. It is the reader’s first point of entry. The atlas begins with a place and gradually opens its surrounding connections.'],
    examine:['Сравни метку станции с меткой купола Нексуса. Линия между карточками в этом интерфейсе означает соседство в атласе.','Compare the station label to the Nexus dome label. The line between the dossiers here means adjacency in the atlas.'] },
  nexus: { name:'NEXUS', type:['Локация','Location'], source:'public',
    body:['В публичном атласе Нексус показан через купол и глубину. Язык описания пространственный: сначала видно сооружение, а дальше возникает вопрос о том, что находится под видимой поверхностью.','The public atlas presents Nexus through the dome motif and depth. Its description is spatial. The structure is visible first, followed by a question about what lies below the visible surface.'],
    examine:['Сопоставь масштаб купола с вертикальным языком Эшелона. Карта реконструкции показывает темы публичного атласа.','Compare the scale of the dome with the vertical language of Echelon. The reconstruction graph tracks themes in the public atlas.'] },
  echelon: { name:'ECHELON', type:['Локация','Location'], source:'public',
    body:['Эшелон представлен отдельным публичным узлом как орбитальный мегаполис. В его визуальной модели улица, железнодорожный тоннель и транспорт разных уровней читаются по отдельности. Модель помогает понять выражение «вертикальная власть» из атласа через то, как город организует движение.','A dedicated public node presents Echelon as an orbital megacity. Its visual model separates the street, railway tunnel and transport at different heights. The model gives spatial meaning to the atlas’s “vertical authority” through the way the city organizes movement.'],
    examine:['Проследи, как три карточки меняют масштаб: станция, сооружение, организация пространства. Это маршрут чтения публичной карты.','Follow the change of scale across three dossiers: station, structure, organization of space. This is a reading path through the public map.'] },
  interruption: { name:'CORE INTERRUPTION', type:['Историческая сцена · INVITE 2025','Historical scene · INVITE 2025'], source:'legacy',
    body:['В оригинальной главе 07 прямой разговор обрывается после маркера CREATOR_SIGNATURE. Экран сообщает о потере соединения и уходит в затемнение. Исторический источник устанавливает порядок вывода, а причина остаётся открытой.','In the original Chapter 07, direct contact breaks after the CREATOR_SIGNATURE marker. The screen reports loss of connection and fades. The historical source establishes the order of the display. The cause remains open.'],
    examine:['Открой историческую главу и сравни последний вывод с отметкой в эпилоге. Граница между видимой записью и трактовкой сохранена.','Open the historical chapter and compare its final lines with the epilogue marker. The distinction between the visible record and interpretation is preserved.'] },
  receiver: {name:'ARCHIVE RECEIVER', type:['Технология · реконструкция','Technology · reconstruction'], source:'reconstruction',
    body:['Приёмник — художественное устройство этой истории. Он показывает заголовок, голосовой канал и поле свидетеля как отдельные элементы. Заголовок указывает на происхождение копии. Голос читает копию и иногда предлагает собственное толкование.','The receiver is a fictional device in this story. It presents the header, voice channel and witness field as separate elements. The header indicates the copy’s origin. The voice reads the copy and can offer an interpretation.'],
    examine:['Проследи цепочку «запись → приёмник → голос». Она показывает, где у свидетельства появляется интерпретация.','Follow “record → receiver → voice”. That chain shows where an interpretation enters the testimony.']},
  record: {name:'ENTRY_142', type:['Документ · реконструкция','Document · reconstruction'], source:'reconstruction',
    body:['Две архивные копии имеют одну метку. В А присутствует машинная отметка свидетеля. В B соответствующее поле пустое, поэтому по B нельзя установить присутствие или отсутствие свидетеля. В реконструкции обе копии остались доступны после обрыва канала.','Two archival copies share the same identifier. A includes a machine witness mark. B leaves the field blank, so B cannot establish either presence or absence. In the reconstruction both copies survive the loss of contact.'],
    examine:['Попробуй прочитать поле B отдельно от версии А. Оно сообщает, какие данные отсутствуют в этой копии.','Read the B field independently of A. It tells you which data is absent in that specific copy.']}
} satisfies Record<string,{name:string;type:Pair;body:Pair;examine:Pair;source:'public'|'legacy'|'reconstruction'}>
export type ObjectId = keyof typeof dossiers
export const relationKinds = {
  evidence:['Документальная связь внутри истории','Documentary link within the story'],
  interpretation:['Интерпретация голоса','Voice interpretation'],
  atlas:['Соседство карточек публичного атласа','Adjacent public atlas entries'],
  artifact:['Соседство исторических артефактов','Historical artifact association'],
} satisfies Record<string,Pair>
export type RelationKind = keyof typeof relationKinds
export const relations: {from:ObjectId;to:ObjectId;kind:RelationKind;label:Pair}[] = [
  {from:'record',to:'receiver',kind:'evidence',label:['передано через','relayed through']},
  {from:'receiver',to:'axi',kind:'evidence',label:['воспроизводит голос','replays the voice']},
  {from:'record',to:'axi',kind:'interpretation',label:['прочитано голосом','read by the voice']},
  {from:'gluhaya',to:'nexus',kind:'atlas',label:['следующая карточка','next dossier']},
  {from:'nexus',to:'echelon',kind:'atlas',label:['следующая карточка','next dossier']},
  {from:'viktor',to:'interruption',kind:'artifact',label:['представлены в INVITE 2025','appear in INVITE 2025']},
]
