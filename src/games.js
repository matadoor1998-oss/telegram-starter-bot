import { InlineKeyboard } from "grammy"
import { moscowDate } from "./messages.js"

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
const used = new Map()
const sessions = new Map()
const scores = new Map()
const modes = new Map()
const roundAnswers = new Map()
const activeGame = new Map()
const PLAYERS = { 2003972163: { name: "Мохаммад", other: 1692935684 }, 1692935684: { name: "Любовь", other: 2003972163 } }
const DUO_KEY = "mohammad-love"

function fresh(key) {
  let list = used.get(key)
  if (!list || !list.length) {
    list = [...pools[key]]
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[list[i], list[j]] = [list[j], list[i]]
    }
    used.set(key, list)
  }
  return list.pop()
}
function dailyKey() {
  const d = moscowDate()
  const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000)
  return keys[((day % keys.length) + keys.length) % keys.length]
}
function chatId(ctx) { return String(ctx.chat?.id ?? ctx.from.id) }
function sessionId(ctx, key) { return DUO_KEY + ":" + key }
function playerName(turn) { return turn === 0 ? "Мохаммад" : "Любовь" }
function modeFor(ctx) { return modes.get(DUO_KEY) || "competitive" }

function gameMenu(ctx) {
  const kb = new InlineKeyboard()
    .text(modeFor(ctx) === "competitive" ? "🏆 Соревнование ✓" : "🏆 Соревнование", "game_mode_competitive")
    .text(modeFor(ctx) === "cooperative" ? "🤝 Вместе ✓" : "🤝 Вместе", "game_mode_cooperative")
    .row()
  for (let i = 0; i < keys.length; i += 2) {
    kb.text(labels[keys[i]], "game_" + keys[i])
    if (keys[i + 1]) kb.text(labels[keys[i + 1]], "game_" + keys[i + 1])
    kb.row()
  }
  kb.text("📊 Счёт", "game_scores").row()
    .text("🌟 Игра дня", "game_daily").row()
    .text("🏠 Главное меню", "home")
  return kb
}
function scoreKey(ctx) { return DUO_KEY }
function getScore(ctx) {
  return scores.get(scoreKey(ctx)) || { Mohammad: 0, Love: 0, team: 0 }
}
function scoreText(ctx) {
  const s = getScore(ctx)
  return "🏆 DUO LEADERBOARD\n━━━━━━━━━━━━━━━━━━\n\n🥇 Мохаммад  ·  " + s.Mohammad + " очков\n🥈 Любовь  ·  " + s.Love + " очков\n\n🤝 Командный счёт  ·  " + s.team
}
function roundKeyboard(key, mode, turn) {
  const kb = new InlineKeyboard()
  if (mode === "competitive") {
    kb.text("⭐ Очко Мохаммаду", "game_point_m").text("⭐ Очко Любови", "game_point_l").row()
    kb.text("➡️ Передать ход", "game_next_" + key).row()
  } else {
    kb.text("🤝 Мы справились!", "game_team_point").row()
    kb.text("➡️ Следующий раунд", "game_next_" + key).row()
  }
  kb.text("📊 Счёт", "game_scores").text("🎮 Все игры", "games_menu").row()
    .text("💗 В меню", "home")
  return kb
}
async function showRound(ctx, key, question, title = labels[key]) {
  const id = sessionId(ctx, key)
  const mode = modeFor(ctx)
  const previous = sessions.get(id)
  const turn = previous ? 1 - previous.turn : 0
  const session = { turn, question, title, mode, key }
  sessions.set(id, session)
  activeGame.set(2003972163, key)
  activeGame.set(1692935684, key)
  roundAnswers.set(id, {})
  const intro = mode === "competitive"
    ? "\n\n🏁 Соревновательный режим: отвечайте по очереди. После проверки ответа начислите очко победителю."
    : "\n\n🤝 CO-OP MODE · решайте вместе и собирайте общий счёт."
  const caption = title + "\n━━━━━━━━━━━━━━\n\n" + question + intro +
    (mode === "competitive" ? "\n\n🎤 Первый ход: " + playerName(turn) : "") +
    "\n\n💬 Напишите свой ответ обычным сообщением — он появится и у второго игрока.";
  const photo = gameCovers[key] || gameCovers.truth
  const markup = roundKeyboard(key, mode, turn)
  await ctx.replyWithPhoto(photo, { caption, reply_markup: markup })
  const otherId = PLAYERS[ctx.from.id]?.other
  if (otherId) {
    await ctx.api.sendPhoto(otherId, photo, { caption, reply_markup: markup }).catch(err => {
      console.error("[games] could not mirror round to partner:", err?.description || err?.message || err)
    })
  }
}
export function registerGames(bot) {
  bot.callbackQuery("games_menu", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply("🎮 DUO ARCADE — GAME SELECT\n━━━━━━━━━━━━━━━━━━\nВыберите режим, затем запускайте любую игру.\n\n🏆 Соревнование — личные очки и победитель.\n🤝 Вместе — общий счёт и командные задания.\n\n🎲 Вопросы перемешиваются и возвращаются только после полного круга.", { reply_markup: gameMenu(ctx) })
  })
  bot.callbackQuery(/^game_mode_(competitive|cooperative)$/, async (ctx) => {
    modes.set(DUO_KEY, ctx.match[1])
    await ctx.answerCallbackQuery({ text: ctx.match[1] === "competitive" ? "🏆 Соревнование включено" : "🤝 Совместная игра включена" })
    await ctx.editMessageReplyMarkup({ reply_markup: gameMenu(ctx) })
    await ctx.api.sendMessage(PLAYERS[ctx.from.id].other, "🎮 Режим игры изменён: " + (ctx.match[1] === "competitive" ? "🏆 Соревнование" : "🤝 Вместе")).catch(() => {})
  })
  bot.callbackQuery("game_scores", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.replyWithPhoto(gameCovers.tournament, { caption: scoreText(ctx), reply_markup: new InlineKeyboard().text("🎮 К играм", "games_menu").text("↩️ В меню", "home") })
    await ctx.api.sendPhoto(PLAYERS[ctx.from.id].other, gameCovers.tournament, { caption: scoreText(ctx) }).catch(() => {})
  })
  bot.callbackQuery("game_point_m", async (ctx) => {
    const s = getScore(ctx); s.Mohammad += 1; scores.set(scoreKey(ctx), s)
    await ctx.answerCallbackQuery({ text: "Очко Мохаммаду! ⭐" })
    await ctx.replyWithPhoto(gameCovers.tournament, { caption: scoreText(ctx), reply_markup: new InlineKeyboard().text("🎮 Следующий раунд", "games_menu") })
    await ctx.api.sendMessage(PLAYERS[ctx.from.id].other, scoreText(ctx)).catch(() => {})
  })
  bot.callbackQuery("game_point_l", async (ctx) => {
    const s = getScore(ctx); s.Love += 1; scores.set(scoreKey(ctx), s)
    await ctx.answerCallbackQuery({ text: "Очко Любови! ⭐" })
    await ctx.replyWithPhoto(gameCovers.tournament, { caption: scoreText(ctx), reply_markup: new InlineKeyboard().text("🎮 Следующий раунд", "games_menu") })
    await ctx.api.sendMessage(PLAYERS[ctx.from.id].other, scoreText(ctx)).catch(() => {})
  })
  bot.callbackQuery("game_team_point", async (ctx) => {
    const s = getScore(ctx); s.team += 1; scores.set(scoreKey(ctx), s)
    await ctx.answerCallbackQuery({ text: "Общее очко! 🤝" })
    await ctx.replyWithPhoto(gameCovers.tournament, { caption: scoreText(ctx), reply_markup: new InlineKeyboard().text("🎮 Следующий раунд", "games_menu") })
    await ctx.api.sendMessage(PLAYERS[ctx.from.id].other, scoreText(ctx)).catch(() => {})
  })
  bot.callbackQuery(/^game_next_([a-z_]+)$/, async (ctx) => {
    await ctx.answerCallbackQuery()
    const key = ctx.match[1]
    await showRound(ctx, key, fresh(key))
  })
  bot.callbackQuery("game_daily", async (ctx) => {
    await ctx.answerCallbackQuery()
    const key = dailyKey()
    await showRound(ctx, key, fresh(key), "🌟 ИГРА ДНЯ — " + labels[key])
  })
  bot.on("message:text", async (ctx, next) => {
    const player = PLAYERS[ctx.from.id]
    if (!player || ctx.message.text.startsWith("/")) return next()
    const key = activeGame.get(ctx.from.id)
    if (!key) return next()
    const id = sessionId(ctx, key)
    const session = sessions.get(id)
    if (!session) return next()
    const answers = roundAnswers.get(id) || {}
    answers[String(ctx.from.id)] = ctx.message.text
    roundAnswers.set(id, answers)
    const otherName = player.other === 2003972163 ? "Мохаммад" : "Любовь"
    await ctx.api.sendMessage(player.other, "💬 Ответ от " + player.name + ":\n" + ctx.message.text).catch(err => {
      console.error("[games] answer relay failed:", err?.description || err?.message || err)
    })
    if (answers["2003972163"] && answers["1692935684"]) {
      const summary = "💞 ОТВЕТЫ ОБОИХ\n━━━━━━━━━━━━━━\n\nМохаммад: " + answers["2003972163"] + "\n\nЛюбовь: " + answers["1692935684"]
      await ctx.reply(summary)
      await ctx.api.sendMessage(player.other, summary).catch(() => {})
      roundAnswers.set(id, {})
    } else {
      await ctx.reply("💌 Ответ отправлен Любови/Мохаммаду. Ждём второй ответ!")
    }
  })
  bot.callbackQuery(/^game_([a-z_]+)$/, async (ctx) => {
    const key = ctx.match[1]
    if (!pools[key]) return ctx.answerCallbackQuery()
    await ctx.answerCallbackQuery()
    await showRound(ctx, key, fresh(key))
  })
}
