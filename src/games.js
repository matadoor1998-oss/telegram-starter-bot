import { InlineKeyboard } from "grammy"
import { moscowDate } from "./messages.js"
import { getGameState, setGameState } from "./store.js"

const pools = {
  truth: [
    "Какой мой поступок заставил тебя почувствовать себя особенно любимым человеком?",
    "О чём ты мечтаешь, но пока стесняешься рассказать?",
    "Какое наше воспоминание ты хранишь особенно бережно?",
    "Что ты хотел(а) бы попробовать вместе впервые?",
    "Какой маленький знак внимания для тебя важнее дорогого подарка?",
    "В какой момент ты понял(а), что я стал(а) тебе близким человеком?",
    "Что помогает тебе чувствовать себя спокойно рядом со мной?",
    "Какой мой смешной недостаток тебе уже нравится?",
    "Как выглядит идеальный день только для нас двоих?",
    "Какую традицию ты хочешь создать именно для нашей пары?",
    "Какой вопрос ты давно хотел(а) мне задать?",
    "Что я делаю такого, от чего ты невольно улыбаешься?"
  ],
  who: [
    "Кто первым пишет после ссоры?",
    "Кто дольше выбирает, что заказать?",
    "Кто чаще отправляет милые сообщения?",
    "Кто лучше хранит секреты?",
    "Кто скорее предложит спонтанное путешествие?",
    "Кто больше любит обниматься?",
    "Кто чаще смешит другого?",
    "Кто быстрее засыпает?",
    "Кто чаще вспоминает прошлые моменты?",
    "Кто лучше ориентируется в незнакомом городе?",
    "Кто скорее устроит сюрприз?",
    "Кто дольше собирается на выход?"
  ],
  know: [
    "Какой мой любимый напиток?",
    "Какой подарок меня по-настоящему обрадует?",
    "Что помогает мне поднять настроение?",
    "Какое блюдо я готов(а) есть чаще всего?",
    "Какое место я мечтаю посетить?",
    "Что я обычно делаю, когда нервничаю?",
    "Какой фильм или жанр я люблю?",
    "Какой комплимент мне приятнее всего услышать?",
    "Что я выберу: море или горы?",
    "Какой мой идеальный выходной?",
    "Что я больше ценю: сюрприз или заранее запланированный подарок?",
    "Какую привычку я хотел(а) бы изменить?"
  ],
  wish: [
    "Угадай, какое совместное приключение я хочу пережить.",
    "Угадай, какой подарок без повода меня обрадует.",
    "Угадай, куда я хотел(а) бы отправиться на свидание.",
    "Угадай, какое блюдо я хочу попробовать вместе.",
    "Угадай, какое воспоминание я хотел(а) бы повторить.",
    "Угадай, какой навык я хотел(а) бы освоить вдвоём.",
    "Угадай, какой вечер я считаю идеальным.",
    "Угадай, какую нашу традицию я хочу придумать."
  ],
  emoji: [
    "❤️🏠🔑 — Что важнее всего создать вместе?",
    "🌧️☕🫂 — Какой уютный вечер здесь зашифрован?",
    "✈️🧳🌍 — О чём мечтает эта пара?",
    "🍿🎬🛋️ — Как провести вечер?",
    "💌📱😊 — Что может поднять настроение одним сообщением?",
    "🌅🚶‍♀️🚶‍♂️ — Какое свидание изображено?",
    "🎁🙈💗 — Как называется такой сюрприз?",
    "🌙⭐💭 — О чём можно говорить до поздней ночи?",
    "📸🕰️❤️ — Что мы хотим сохранить?",
    "🍓🍫😋 — Какое сладкое свидание придумали эмодзи?"
  ],
  choose: [
    "Неделя путешествия вместе или месяц уютных вечеров дома?",
    "Устроить сюрприз или получить сюрприз?",
    "Пересмотреть наше первое свидание или увидеть будущее через 10 лет?",
    "Море на рассвете или город ночью?",
    "Долгие разговоры или молчаливые объятия?",
    "Совместно готовить или заказать любимую еду?",
    "Получить письмо от руки или неожиданное голосовое?",
    "Спонтанная поездка или идеально спланированное путешествие?",
    "Тысяча маленьких свиданий или одно большое приключение?",
    "Фотоальбом наших моментов или видеоистория нашей пары?"
  ],
  action: [
    "Скажи три вещи, за которые ты благодарен(на) партнёру.",
    "Изобрази вашу первую встречу, а второй пусть угадает момент.",
    "Придумай новое ласковое прозвище для партнёра.",
    "Расскажи смешную историю о вас за одну минуту.",
    "Сделай искренний комплимент, которого ещё никогда не говорил(а).",
    "Выбери песню, которая напоминает о вашей паре.",
    "Опиши идеальное свидание за 20 секунд.",
    "Назови пять причин, почему вам весело вместе.",
    "Придумайте секретное рукопожатие или приветствие.",
    "Отправьте друг другу голосовое признание на 15 секунд.",
    "Нарисуйте друг друга за 30 секунд и покажите результат.",
    "Обнимитесь 20 секунд, не отвлекаясь на телефон."
  ],
  memory: [
    "Вспомните, о чём вы говорили в один из первых дней знакомства.",
    "Какой совместный день хочется повторить?",
    "Какой ваш самый смешной общий момент?",
    "Какое сообщение от партнёра ты помнишь до сих пор?",
    "Вспомните момент, когда вы особенно гордились друг другом.",
    "Какое место теперь напоминает вам о вашей истории?",
    "Какой маленький сюрприз запомнился сильнее всего?",
    "Что вы впервые сделали вместе?"
  ],
  association: [
    "Назови слово, которое у тебя ассоциируется со мной. Объясни почему.",
    "Какой цвет лучше всего описывает наши отношения?",
    "Если бы наша пара была временем года, каким?",
    "Назови три ассоциации к слову «дом».",
    "Какая песня могла бы стать названием нашей истории?",
    "Если бы мы были героями фильма, какого жанра?",
    "Какой вкус напоминает тебе о счастливом дне?",
    "Одним словом опиши наше будущее."
  ],
  story: [
    "Начни историю словами: «Однажды мы решили уехать туда, где…»",
    "Продолжи: «Самый неожиданный подарок, который мы получили, был…»",
    "Начни: «В нашем доме будущего обязательно будет…»",
    "Продолжи: «Однажды ночью мы услышали за окном…»",
    "Начни: «Если бы у нас был целый месяц без забот, мы бы…»",
    "Продолжи: «Наше самое смешное приключение началось с фразы…»"
  ],
  speed: [
    "За 20 секунд назовите 5 вещей, которые хотите сделать вместе.",
    "По очереди назовите 7 комплиментов, не повторяясь.",
    "Кто быстрее назовёт 5 фильмов для совместного вечера?",
    "За 30 секунд придумайте 10 вариантов свидания.",
    "По очереди назовите 8 вещей, за которые благодарны друг другу.",
    "Кто быстрее назовёт 5 городов для будущего путешествия?",
    "За 20 секунд придумайте 5 смешных прозвищ друг другу.",
    "Назовите по очереди 6 любимых общих воспоминаний."
  ],
  alphabet: [
    "Назовите по очереди романтические слова на буквы алфавита. Кто не смог за 5 секунд — пропускает ход.",
    "Назовите города, куда хотите поехать, по алфавиту.",
    "Придумайте комплименты на буквы ваших имён.",
    "Назовите блюда для вашего идеального ужина по алфавиту.",
    "По очереди называйте занятия для свидания на следующую букву."
  ],
  future: [
    "Как может выглядеть ваш обычный счастливый день через пять лет?",
    "Какую поездку обязательно нужно совершить вместе?",
    "Какую общую цель вы хотите достичь в следующем году?",
    "Какой дом или пространство вы хотели бы создать?",
    "Какую традицию вы хотите сохранить на долгие годы?",
    "Чему вы хотели бы научиться вместе?",
    "Как вы хотите отмечать важные даты?",
    "Какое приключение должно обязательно появиться в вашей общей истории?"
  ]
,
  trivia: [
    "Как называется столица Австралии? Ответ: Канберра.",
    "Сколько планет в Солнечной системе? Ответ: 8.",
    "Какой океан самый большой? Ответ: Тихий.",
    "Какой химический символ у золота? Ответ: Au.",
    "Сколько сторон у шестиугольника? Ответ: 6.",
    "Какое животное самое быстрое на суше? Ответ: гепард.",
    "В какой стране находится город Киото? Ответ: Япония.",
    "Сколько минут в двух часах? Ответ: 120.",
    "Как называется самая высокая гора мира над уровнем моря? Ответ: Эверест.",
    "Какой язык программирования назван в честь комедийного шоу? Ответ: Python.",
    "Как называется боязнь пауков? Ответ: арахнофобия.",
    "Какой газ растения поглощают при фотосинтезе? Ответ: углекислый газ."
  ],
  emoji_movies: [
    "🦁👑 — Угадай мультфильм.",
    "🚢🧊💔 — Угадай фильм.",
    "🧙‍♂️⚡🏰 — Угадай франшизу.",
    "🕷️🧑🏙️ — Угадай супергероя.",
    "🦖🏝️🚙 — Угадай фильм.",
    "👽🚲🌕 — Угадай фильм.",
    "🐠🔍🌊 — Угадай мультфильм.",
    "❄️👸⛄ — Угадай мультфильм.",
    "🏴‍☠️⚓💀 — Угадай кинофраншизу.",
    "🐼🥋🏯 — Угадай мультфильм."
  ],
  riddles: [
    "Что становится мокрым, пока сушит? Ответ: полотенце.",
    "Чем больше из неё берёшь, тем больше она становится. Что это? Ответ: яма.",
    "Что принадлежит тебе, но другие используют чаще? Ответ: твоё имя.",
    "У чего есть города, но нет домов; реки, но нет воды? Ответ: карта.",
    "Что можно сломать, даже не прикасаясь? Ответ: обещание.",
    "Что всегда перед тобой, но ты этого не видишь? Ответ: будущее.",
    "У какого месяца 28 дней? Ответ: у каждого.",
    "Что поднимается вверх, когда дождь идёт вниз? Ответ: зонт."
  ],
  would_you_rather: [
    "Всегда говорить только шёпотом или всегда петь вместо речи?",
    "Неделю жить без телефона или неделю без сладкого?",
    "Уметь летать, но только со скоростью ходьбы, или быть невидимым на 10 секунд?",
    "Сражаться с одной уткой размером с лошадь или со ста лошадьми размером с утку?",
    "Всегда опаздывать на 10 минут или приходить на час раньше?",
    "Есть только пиццу месяц или никогда больше не есть пиццу?",
    "Читать мысли животных или понимать все языки мира?",
    "Жить без музыки или без фильмов?"
  ],
  meme_battle: [
    "Придумай подпись к ситуации: ты открыл холодильник в пятый раз за 10 минут.",
    "Как назвать фильм о человеке, который нажал «ещё 5 минут» и проспал?",
    "Придумай самый смешной статус для понедельника.",
    "Озвучь мысли кота, который уронил стакан и смотрит на тебя.",
    "Придумай рекламный слоган для обычной картошки.",
    "Как бы называлась реалити-программа о вашей повседневной жизни?",
    "Придумай оправдание, почему ты съел последний кусок.",
    "Составь смешное объявление о поиске пропавшего носка."
  ],
  detective: [
    "Человек вошёл в кафе, попросил стакан воды. Бармен внезапно направил на него фонарик. Человек сказал «спасибо» и ушёл. Почему? Ответ: у него была икота, его испугали.",
    "Мужчина смотрит на фото и говорит: «У меня нет братьев и сестёр, но отец этого человека — сын моего отца». Кто на фото? Ответ: его сын.",
    "В комнате нашли лужу воды и разбитое стекло. Рядом никого. Что произошло? Ответ: разбился аквариум.",
    "Человек живёт на 20-м этаже, но обычно едет лифтом до 10-го и идёт пешком. В дождь едет до 20-го. Почему? Ответ: он невысокого роста и достаёт до верхней кнопки зонтом.",
    "Два человека сыграли пять партий в шахматы. Каждый выиграл три. Как? Ответ: они играли не друг с другом."
  ],
  word_duel: [
    "Назовите по очереди животных на последнюю букву предыдущего слова. Кто задумался дольше 5 секунд — проиграл раунд.",
    "Назовите по очереди города. Нельзя повторять уже названные.",
    "За минуту назовите как можно больше слов на букву «К».",
    "Составьте цепочку: фильм — актёр — другой фильм с этим актёром.",
    "Назовите по очереди блюда, не повторяясь.",
    "Скажите слово, начинающееся на последнюю букву слова соперника. Повтор запрещён."
  ],
  tournament: [
    "Раунд камень–ножницы–бумага! Одновременно отправьте свой выбор в чат и сравните.",
    "Угадайте число от 1 до 10. Каждый пишет свой вариант — побеждает тот, кто ближе к загаданному 7.",
    "Блиц: назовите по очереди 5 стран за 15 секунд.",
    "Кто быстрее назовёт 3 фильма с одним и тем же актёром?",
    "Соревнование на память: прочитайте 10 слов, закройте сообщение и повторите их через минуту."
  ],
  wheel: [
    "🎡 Скажи скороговорку три раза быстро.",
    "🎡 Придумай танец на 10 секунд.",
    "🎡 Говори следующие два раунда голосом диктора.",
    "🎡 Нарисуй закрытыми глазами кота.",
    "🎡 Назови 10 вещей синего цвета за 20 секунд.",
    "🎡 Расскажи историю, используя слова «арбуз», «космос» и «такси».",
    "🎡 Изобрази известную личность, пока второй угадывает.",
    "🎡 Следующие 60 секунд отвечай только вопросами."
  ],
  attention: [
    "Запомните последовательность: 4–9–2–7–1. Теперь назовите её в обратном порядке.",
    "Сколько букв «А» в слове «АБРАКАДАБРА»? Ответ: 5.",
    "Что тяжелее: килограмм железа или килограмм пуха? Ответ: одинаково.",
    "Назови три предмета на столе, не глядя на него.",
    "Найди лишнее: яблоко, груша, морковь, персик. Ответ: морковь.",
    "Сколько раз можно вычесть 5 из 25? Ответ: один раз.",
    "Продолжи ряд: 2, 4, 8, 16, ... Ответ: 32.",
    "Что можно увидеть с закрытыми глазами? Ответ: сон."
  ],
  music_guess: [
    "Исполнитель: Queen. Угадайте известную песню по подсказке: гимн, который часто поют на стадионах.",
    "Исполнитель: ABBA. Подсказка: песня о танцах и пятничном вечере.",
    "Исполнитель: Michael Jackson. Подсказка: знаменитая песня о лунной походке.",
    "Исполнитель: The Beatles. Подсказка: песня с просьбой оставить себя в покое и позволить жить.",
    "Исполнитель: Adele. Подсказка: песня о приветствии из прошлого.",
    "Исполнитель: Nirvana. Подсказка: песня, в названии которой говорится о подростковом духе.",
    "Исполнитель: Ed Sheeran. Подсказка: песня о форме любви и танце.",
    "Исполнитель: Luis Fonsi. Подсказка: мировой испаноязычный хит с ритмом реггетон."
  ],
  guess_who: [
    "Я — детектив, живущий на Бейкер-стрит. Кто я? Ответ: Шерлок Холмс.",
    "Я — волшебник со шрамом-молнией. Кто я? Ответ: Гарри Поттер.",
    "Я — супергерой, дружелюбный сосед. Кто я? Ответ: Человек-паук.",
    "Я — мышонок в красных шортах, символ студии Disney. Кто я? Ответ: Микки Маус.",
    "Я — капитан пиратов с необычной походкой. Кто я? Ответ: Джек Воробей.",
    "Я — жёлтый герой, живущий в ананасе под водой. Кто я? Ответ: Губка Боб."
  ]
};

const labels = {
  truth: "💗 Правда или вопрос", who: "😂 Кто из нас?", know: "🧠 Знаешь ли ты меня?",
  wish: "🔮 Угадай желание", emoji: "🎭 Угадай по эмодзи", choose: "⚖️ Что выберешь?",
  action: "🔥 Выполни задание", memory: "📸 Угадай воспоминание", association: "💭 Ассоциации",
  story: "📖 История по очереди", speed: "⚡ Быстрый раунд", alphabet: "🔤 Игра в слова",
  future: "🌠 Наше будущее",
  trivia: "🧠 Битва умов", emoji_movies: "🎬 Фильмы по эмодзи",
  riddles: "🧩 Загадки", would_you_rather: "⚖️ Что выберешь?", meme_battle: "🤣 Мем-батл",
  detective: "🕵️ Детектив", word_duel: "🔤 Словесная дуэль", tournament: "🏆 Турнир",
  wheel: "🎡 Колесо безумия", attention: "👀 Проверка внимания",
  music_guess: "🎵 Угадай песню", guess_who: "🎭 Кто я?"
}

const gameDescriptions = {
  truth: "Задавайте друг другу искренние вопросы. Первый игрок отвечает честно, затем второй делится своим ответом. Можно пропустить любой вопрос без объяснений. Цель — лучше узнать друг друга.",
  who: "Прочитайте вопрос «Кто из нас…?» и каждый одновременно назовите того, кто, по вашему мнению, подходит больше. Затем сравните ответы и обсудите совпадения.",
  know: "Попробуйте угадать предпочтения и привычки партнёра. Один читает вопрос, второй называет предполагаемый ответ, затем партнёр раскрывает правильный вариант. За точное угадывание можно начислить очко.",
  wish: "Один игрок читает желание или мечту, а второй пытается угадать, чего именно хочет партнёр. После догадки автор раскрывает свой вариант и рассказывает подробнее.",
  emoji: "Разгадайте фразу, фильм, свидание или идею, зашифрованную эмодзи. Отвечайте по очереди; за правильную догадку начисляйте очко.",
  choose: "В каждом раунде выберите один из двух вариантов. Сначала каждый отвечает самостоятельно, затем объясните свой выбор. Здесь нет неправильных ответов — интереснее сравнить взгляды.",
  action: "Выполняйте весёлые и тёплые задания из карточек. По очереди выбирайте, кто выполняет задание; если оно общее, сделайте его вместе. Любое задание можно пропустить.",
  memory: "Вспомните общие моменты по подсказке. Каждый рассказывает свою версию воспоминания, а затем сравните детали и узнайте, что запомнилось другому.",
  association: "Получите слово или образ и назовите первую ассоциацию. Объясните, почему выбрали именно её. Затем поменяйтесь ролями — здесь важны фантазия и неожиданные ответы.",
  story: "Создавайте одну историю вместе: первый начинает или продолжает фразу, второй добавляет следующее предложение. Чередуйтесь, пока не получится забавный или красивый сюжет.",
  speed: "Выполните задание на скорость за указанное время. Засекайте таймер на телефоне, отвечайте по очереди и считайте выполненные пункты. Побеждает тот, кто справился лучше.",
  alphabet: "Называйте слова на заданную тему по очереди, переходя к следующей букве или используя последнюю букву предыдущего слова — как указано в карточке. Не повторяйтесь; на ответ даётся 5 секунд.",
  future: "Обсуждайте мечты и планы на будущее. Каждый делится своим вариантом, затем выберите одну идею, которую сможете воплотить вместе.",
  trivia: "Проверьте общие знания. По очереди отвечайте на вопрос, не подглядывая в ответ после слова «Ответ». За правильный ответ начисляйте себе очко; затем сравните результат.",
  emoji_movies: "Угадайте фильм, мультфильм или героя по цепочке эмодзи. По очереди называйте варианты; после ответа проверьте догадку по подсказке и передайте ход.",
  riddles: "Один читает загадку, второй пытается найти решение. Ответ указан в карточке после слова «Ответ» — не подглядывайте заранее. Затем поменяйтесь ролями в следующем раунде.",
  would_you_rather: "Выберите, какой из двух необычных вариантов предпочитаете. Каждый обязан выбрать один вариант и объяснить почему. Можно спорить и убеждать друг друга, но менять выбор необязательно.",
  meme_battle: "Придумайте самую смешную подпись, ответ или мини-сценку по заданной ситуации. Каждый предлагает свой вариант, а победителя выбираете голосованием вдвоём.",
  detective: "Решите небольшую детективную загадку. Один читает ситуацию, второй задаёт вопросы, на которые можно ответить «да», «нет» или «неважно». Когда версия готова, откройте объяснение после слова «Ответ».",
  word_duel: "Соревнуйтесь в словесной ловкости: называйте слова по правилам карточки, не повторяйтесь и не задерживайтесь дольше 5 секунд. Кто нарушил правило или не нашёл слово — проиграл раунд.",
  tournament: "Сыграйте мини-соревнование по правилам задания: выполняйте условия одновременно или по очереди. После каждого раунда вместе определите победителя и начислите ему очко.",
  wheel: "Это набор случайных весёлых испытаний. Прочитайте задание и выполните его; затем нажмите «Следующий раунд», чтобы получить новое. Можно играть по очереди или выполнять задания вместе.",
  attention: "Проверьте внимательность и память. Внимательно прочитайте последовательность или условие, затем ответьте, не возвращаясь к подсказке. Сверьте результат и начислите очко за верный ответ.",
  music_guess: "Угадайте песню или исполнителя по музыкальной подсказке. Не ищите ответ в интернете до своей попытки; затем сравните догадки и включите песню, чтобы проверить себя.",
  guess_who: "Угадайте персонажа по подсказкам от первого лица. Задавайте уточняющие вопросы или сразу называйте ответ. После догадки откройте решение в карточке."
};

const gameCovers = {
  truth: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=85",
  who: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1200&q=85",
  know: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=85",
  wish: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=85",
  emoji: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85",
  choose: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1200&q=85",
  action: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=85",
  memory: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85",
  association: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=1200&q=85",
  story: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85",
  speed: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=85",
  alphabet: "https://images.unsplash.com/photo-1455390582262-044c?auto=format&fit=crop&w=1200&q=85",
  future: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85",
  trivia: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
  emoji_movies: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=85",
  riddles: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1200&q=85",
  would_you_rather: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=85",
  meme_battle: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=85",
  detective: "https://images.unsplash.com/photo-1453873531674-2151bcd01707?auto=format&fit=crop&w=1200&q=85",
  word_duel: "https://images.unsplash.com/photo-1455390582262-044c?auto=format&fit=crop&w=1200&q=85",
  tournament: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=85",
  wheel: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
  attention: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1200&q=85",
  music_guess: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=85",
  guess_who: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=85",
}

const keys = Object.keys(pools)
const PLAYERS = { 2003972163: { name: "Мохаммад", other: 1692935684 }, 1692935684: { name: "Любовь", other: 2003972163 } }
let stateCache = null
let stateLoading = null

async function loadState() {
  if (stateCache) return stateCache
  if (!stateLoading) stateLoading = getGameState().then((saved) => {
    stateCache = {
      mode: saved?.mode === "cooperative" ? "cooperative" : "competitive",
      target: [3, 5, 10].includes(Number(saved?.target)) ? Number(saved.target) : 5,
      scores: { Mohammad: Math.max(0, Number(saved?.scores?.Mohammad) || 0), Love: Math.max(0, Number(saved?.scores?.Love) || 0), team: Math.max(0, Number(saved?.scores?.team) || 0) },
      matchFinished: Boolean(saved?.matchFinished),
      roundSeq: Math.max(0, Number(saved?.roundSeq) || 0),
      active: saved?.active && typeof saved.active === "object" ? saved.active : null,
      used: saved?.used && typeof saved.used === "object" ? saved.used : {},
    }
    return stateCache
  }).finally(() => { stateLoading = null })
  return stateLoading
}
async function persist() { await setGameState(await loadState()) }
function scoreText(s) {
  return "🏆 СЧЁТ МАТЧА\n━━━━━━━━━━━━━━━━━━\n\n🥇 Мохаммад: " + s.scores.Mohammad + "\n🥈 Любовь: " + s.scores.Love +
    "\n🤝 Командные очки: " + s.scores.team + "\n\n🎯 Игра до " + s.target + " очков" + (s.matchFinished ? "\n\n🏁 МАТЧ ЗАВЕРШЁН" : "")
}
function menuKeyboard(s) {
  const kb = new InlineKeyboard()
    .text(s.mode === "competitive" ? "🏆 Соревнование ✓" : "🏆 Соревнование", "game_mode_competitive")
    .text(s.mode === "cooperative" ? "🤝 Вместе ✓" : "🤝 Вместе", "game_mode_cooperative").row()
  for (let i = 0; i < keys.length; i += 2) {
    kb.text(labels[keys[i]], "game_info_" + keys[i])
    if (keys[i + 1]) kb.text(labels[keys[i + 1]], "game_info_" + keys[i + 1])
    kb.row()
  }
  return kb.text("🎯 До " + s.target + " очков", "game_target_info").row()
    .text("📊 Счёт", "game_scores").row().text("🌟 Игра дня", "game_daily").row().text("🏠 Главное меню", "home")
}
function shuffle(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]] }
  return copy
}
function nextCard(s, key) {
  let remaining = Array.isArray(s.used[key]) ? s.used[key] : []
  if (!remaining.length) remaining = shuffle(pools[key].map((_, i) => i))
  const index = remaining.pop()
  s.used[key] = remaining
  return pools[key][index]
}
function splitAnswer(card) {
  const marker = " Ответ: "
  const at = card.indexOf(marker)
  return at < 0 ? { question: card, answer: null } : { question: card.slice(0, at).trim(), answer: card.slice(at + marker.length).trim() }
}
function normalize(value) {
  return String(value || "").toLocaleLowerCase("ru").replace(/ё/g, "е")
    .replace(/[«»"'.,!?;:()[\]{}]/g, " ").replace(/\s+/g, " ").trim()
}
function isCorrect(answer, expected) {
  if (!answer || !expected) return false
  const a = normalize(answer), e = normalize(expected)
  if (a === e) return true
  return e.split(/\s*(?:,| или |\/)\s*/).filter(Boolean).some(part => a === part || (part.length >= 5 && a.includes(part)))
}
function resultKeyboard(active) {
  const kb = new InlineKeyboard()
  if (active.mode === "competitive" && !active.objective) {
    kb.text("⭐ Победил Мохаммад", "game_vote_m_" + active.id).row()
      .text("⭐ Победила Любовь", "game_vote_l_" + active.id).row()
      .text("🤝 Ничья", "game_vote_draw_" + active.id).row()
  } else if (active.mode === "cooperative") kb.text("🤝 Раунд выполнен", "game_team_award_" + active.id).row()
  return kb.text("📊 Счёт", "game_scores").row().text("➡️ Следующий раунд", "game_next_" + active.id).row().text("🎮 Все игры", "games_menu").text("🏠 В меню", "home")
}
async function sendToBoth(ctx, text, markup) {
  const first = Number(ctx.from.id), second = PLAYERS[first]?.other
  await ctx.api.sendMessage(first, text, { reply_markup: markup }).catch(err => console.error("[games] send failed:", err?.description || err?.message || err))
  if (second) await ctx.api.sendMessage(second, text, { reply_markup: markup }).catch(err => console.error("[games] partner send failed:", err?.description || err?.message || err))
}
async function startRound(ctx, key, customTitle) {
  const s = await loadState()
  if (s.matchFinished) {
    await ctx.reply("🏁 Матч завершён. Начните новый матч, чтобы продолжить.", { reply_markup: new InlineKeyboard().text("🔄 Новый матч", "game_match_reset").row().text("🎮 Игры", "games_menu") })
    return
  }
  const parsed = splitAnswer(nextCard(s, key))
  s.roundSeq += 1
  const active = { id: s.roundSeq, key, title: customTitle || labels[key], question: parsed.question, answer: parsed.answer,
    objective: Boolean(parsed.answer), mode: s.mode, answers: {}, resolved: false, createdAt: Date.now() }
  s.active = active
  await persist()
  const rules = active.mode === "competitive"
    ? "🏆 СОРЕВНОВАНИЕ\nКаждый отправляет ответ боту в личном чате. В заданиях с проверяемым ответом очко начисляется автоматически. В остальных вы выбираете победителя после сравнения."
    : "🤝 КОМАНДНАЯ ИГРА\nОба отправляют ответы в личном чате. После сравнения нажмите «Раунд выполнен», чтобы получить одно общее очко."
  const caption = "💗 " + active.title + "\n━━━━━━━━━━━━━━━━━━\n\n" + active.question + "\n\n" + rules +
    "\n\n🔒 Ответы скрыты до тех пор, пока оба не ответят."
  const photo = gameCovers[key] || gameCovers.truth
  const markup = new InlineKeyboard().text("📊 Текущий счёт", "game_scores").row().text("🎮 Все игры", "games_menu").text("🏠 В меню", "home")
  await ctx.replyWithPhoto(photo, { caption, reply_markup: markup })
  const partner = PLAYERS[ctx.from.id]?.other
  if (partner) await ctx.api.sendPhoto(partner, photo, { caption, reply_markup: markup }).catch(err => console.error("[games] round delivery failed:", err?.description || err?.message || err))
}
async function revealRound(ctx, active, s) {
  const a = active.answers["2003972163"] || "—", b = active.answers["1692935684"] || "—"
  let message = "💌 ОТВЕТЫ ОТКРЫТЫ\n━━━━━━━━━━━━━━━━━━\n\n👤 Мохаммад:\n" + a + "\n\n👤 Любовь:\n" + b
  if (active.objective) {
    const correctM = isCorrect(a, active.answer), correctL = isCorrect(b, active.answer)
    message += "\n\n✅ Правильный ответ: " + active.answer + "\n\n" +
      (correctM ? "⭐ Мохаммад ответил верно." : "▫️ Мохаммад: неверно.") + "\n" +
      (correctL ? "⭐ Любовь ответила верно." : "▫️ Любовь: неверно.")
    if (active.mode === "competitive") {
      if (correctM) s.scores.Mohammad += 1
      if (correctL) s.scores.Love += 1
      active.resolved = true
      if (s.scores.Mohammad >= s.target || s.scores.Love >= s.target) s.matchFinished = true
      message += "\n\n" + scoreText(s)
    } else message += "\n\nЕсли оба справились, нажмите «Раунд выполнен»."
  } else message += "\n\n🗳️ Здесь нет единственного правильного ответа. Выберите победителя по договорённости."
  await persist()
  const markup = resultKeyboard(active)
  await ctx.api.sendMessage(2003972163, message, { reply_markup: markup }).catch(() => {})
  await ctx.api.sendMessage(1692935684, message, { reply_markup: markup }).catch(() => {})
  if (s.matchFinished) {
    const mWon = s.scores.Mohammad >= s.target
    const lWon = s.scores.Love >= s.target
    const winner = mWon && lWon ? "Ничья — оба достигли цели!" : mWon ? "Мохаммад" : "Любовь"
    await sendToBoth(ctx, "🏆 МАТЧ ЗАВЕРШЁН!\nРезультат: " + winner + "\n\n" + scoreText(s),
      new InlineKeyboard().text("🔄 Новый матч", "game_match_reset").row().text("🎮 Все игры", "games_menu"))
  }
}
export function registerGames(bot) {
  bot.callbackQuery("games_menu", async ctx => {
    await ctx.answerCallbackQuery()
    const s = await loadState()
    await ctx.reply("🎮 DUO ARCADE\n━━━━━━━━━━━━━━━━━━\nВыберите игру. В каждой игре есть собственные правила.\n\n🏆 Соревнование — автоматические очки за проверяемые ответы.\n🤝 Вместе — общий командный счёт.\n\n" + scoreText(s), { reply_markup: menuKeyboard(s) })
  })
  bot.callbackQuery(/^game_mode_(competitive|cooperative)$/, async ctx => {
    const s = await loadState()
    if (s.active && !s.active.resolved) return ctx.answerCallbackQuery({ text: "Сначала завершите текущий раунд.", show_alert: true })
    s.mode = ctx.match[1]; await persist()
    await ctx.answerCallbackQuery({ text: "Режим изменён" })
    await sendToBoth(ctx, "🎮 Режим изменён: " + (s.mode === "competitive" ? "🏆 Соревнование" : "🤝 Вместе"), menuKeyboard(s))
  })
  bot.callbackQuery("game_target_info", async ctx => {
    const s = await loadState(); await ctx.answerCallbackQuery()
    const kb = new InlineKeyboard().text(s.target === 3 ? "3 очка ✓" : "3 очка", "game_target_3")
      .text(s.target === 5 ? "5 очков ✓" : "5 очков", "game_target_5")
      .text(s.target === 10 ? "10 очков ✓" : "10 очков", "game_target_10").row().text("↩️ Назад", "games_menu")
    await ctx.reply("🎯 Выберите длину матча. Побеждает первый, кто достигнет цели.", { reply_markup: kb })
  })
  bot.callbackQuery(/^game_target_(3|5|10)$/, async ctx => {
    const s = await loadState(); s.target = Number(ctx.match[1]); s.scores = { Mohammad: 0, Love: 0, team: 0 }; s.matchFinished = false; s.active = null
    await persist(); await ctx.answerCallbackQuery({ text: "Новый матч до " + s.target + " очков" })
    await sendToBoth(ctx, "🎯 Новый матч до " + s.target + " очков. Счёт обнулён.", menuKeyboard(s))
  })
  bot.callbackQuery("game_scores", async ctx => {
    const s = await loadState(); await ctx.answerCallbackQuery()
    await ctx.reply(scoreText(s), { reply_markup: new InlineKeyboard().text("🔄 Новый матч", "game_match_reset").row().text("🎮 К играм", "games_menu") })
  })
  bot.callbackQuery("game_match_reset", async ctx => {
    const s = await loadState(); s.scores = { Mohammad: 0, Love: 0, team: 0 }; s.matchFinished = false; s.active = null
    await persist(); await ctx.answerCallbackQuery({ text: "Новый матч начался!" })
    await sendToBoth(ctx, "💗 НОВЫЙ МАТЧ!\nСчёт обнулён. Играем до " + s.target + " очков.", menuKeyboard(s))
  })
  bot.callbackQuery(/^game_info_([a-z_]+)$/, async ctx => {
    const key = ctx.match[1]
    if (!pools[key]) return ctx.answerCallbackQuery({ text: "Игра не найдена." })
    await ctx.answerCallbackQuery()
    const caption = "💗 " + labels[key] + "\n━━━━━━━━━━━━━━━━━━\n\n📖 КАК ИГРАТЬ\n" + gameDescriptions[key] +
      "\n\n🎯 Результат фиксируется после ответов обоих игроков."
    const photo = gameCovers[key] || gameCovers.truth
    const kb = new InlineKeyboard().text("💞 Начать игру", "game_start_" + key).row().text("🎮 К выбору игр", "games_menu").text("🏠 В меню", "home")
    await ctx.replyWithPhoto(photo, { caption, reply_markup: kb })
    await ctx.api.sendPhoto(PLAYERS[ctx.from.id].other, photo, { caption, reply_markup: kb }).catch(() => {})
  })
  bot.callbackQuery(/^game_start_([a-z_]+)$/, async ctx => {
    const key = ctx.match[1]
    if (!pools[key]) return ctx.answerCallbackQuery({ text: "Игра не найдена." })
    const s = await loadState()
    if (s.active && !s.active.resolved) return ctx.answerCallbackQuery({ text: "Сначала закончите текущий раунд.", show_alert: true })
    await ctx.answerCallbackQuery({ text: "Раунд начался!" }); await startRound(ctx, key)
  })
  bot.callbackQuery(/^game_next_(\d+)$/, async ctx => {
    const s = await loadState(), id = Number(ctx.match[1])
    if (!s.active || s.active.id !== id || !s.active.resolved) return ctx.answerCallbackQuery({ text: "Раунд ещё не завершён или кнопка устарела.", show_alert: true })
    await ctx.answerCallbackQuery(); await startRound(ctx, s.active.key)
  })
  bot.callbackQuery("game_daily", async ctx => {
    const s = await loadState()
    if (s.active && !s.active.resolved) return ctx.answerCallbackQuery({ text: "Сначала завершите текущий раунд.", show_alert: true })
    const d = moscowDate(), day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000)
    const key = keys[((day % keys.length) + keys.length) % keys.length]
    await ctx.answerCallbackQuery(); await startRound(ctx, key, "🌟 ИГРА ДНЯ — " + labels[key])
  })
  bot.callbackQuery(/^game_vote_(m|l|draw)_(\d+)$/, async ctx => {
    const s = await loadState(), active = s.active
    if (!active || active.id !== Number(ctx.match[2]) || active.resolved || active.objective || active.mode !== "competitive")
      return ctx.answerCallbackQuery({ text: "Результат этого раунда уже зафиксирован.", show_alert: true })
    const choice = ctx.match[1]
    if (choice === "m") s.scores.Mohammad += 1
    if (choice === "l") s.scores.Love += 1
    active.resolved = true
    if (s.scores.Mohammad >= s.target || s.scores.Love >= s.target) s.matchFinished = true
    await persist(); await ctx.answerCallbackQuery({ text: "Результат засчитан один раз." })
    const summary = (choice === "draw" ? "🤝 Ничья." : "⭐ Очко получает " + (choice === "m" ? "Мохаммад." : "Любовь.")) + "\n\n" + scoreText(s)
    const kb = s.matchFinished ? new InlineKeyboard().text("🔄 Новый матч", "game_match_reset").row().text("🎮 Все игры", "games_menu")
      : new InlineKeyboard().text("➡️ Следующий раунд", "game_next_" + active.id).row().text("🎮 Все игры", "games_menu")
    const winnerText = choice === "m" ? "Мохаммад" : "Любовь"
    await sendToBoth(ctx, s.matchFinished ? "🏆 МАТЧ ЗАВЕРШЁН!\nПобедитель: " + winnerText + "\n\n" + summary : summary, kb)
  })
  bot.callbackQuery(/^game_team_award_(\d+)$/, async ctx => {
    const s = await loadState(), active = s.active
    if (!active || active.id !== Number(ctx.match[1]) || active.resolved || active.mode !== "cooperative")
      return ctx.answerCallbackQuery({ text: "Этот раунд уже закрыт.", show_alert: true })
    s.scores.team += 1; active.resolved = true; if (s.scores.team >= s.target) s.matchFinished = true
    await persist(); await ctx.answerCallbackQuery({ text: "Командное очко засчитано!" })
    const kb = s.matchFinished ? new InlineKeyboard().text("🔄 Новый матч", "game_match_reset").row().text("🎮 Все игры", "games_menu")
      : new InlineKeyboard().text("➡️ Следующий раунд", "game_next_" + active.id).row().text("🎮 Все игры", "games_menu")
    await sendToBoth(ctx, (s.matchFinished ? "🏆 КОМАНДНАЯ ПОБЕДА!\n\n" : "🤝 Командное очко!\n\n") + scoreText(s), kb)
  })
  bot.on("message:text", async (ctx, next) => {
    const player = PLAYERS[ctx.from.id]
    if (!player || ctx.message.text.startsWith("/")) return next()
    if (ctx.chat?.type !== "private") { await ctx.reply("🔒 Отправляйте ответы только в личном чате с ботом."); return }
    const s = await loadState(), active = s.active
    if (!active || active.resolved) return next()
    const userId = String(ctx.from.id)
    if (active.answers[userId] !== undefined) { await ctx.reply("🔒 Ответ уже принят. Ждите второго игрока."); return }
    const answer = ctx.message.text.trim().slice(0, 500)
    if (!answer) { await ctx.reply("Напишите ответ текстом."); return }
    active.answers[userId] = answer; await persist()
    await ctx.reply("💌 Ответ принят и скрыт от партнёра. Ждём второго игрока.")
    if (active.answers["2003972163"] !== undefined && active.answers["1692935684"] !== undefined) await revealRound(ctx, active, s)
  })
}
