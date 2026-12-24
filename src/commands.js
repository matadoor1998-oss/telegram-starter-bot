import { InlineKeyboard } from "grammy"
import { dailyMessageFor, moscowDate } from "./messages.js"
import { addEvent, addQuestProgress, getState } from "./store.js"
import { extraTopics, extraCompliments, extraLoveWords, extraDates, extraChallenges } from "./extra-content.js"
import { registerGames } from "./games.js"
import { registerCinema } from "./cinema.js"

// Романтическая визуальная тема: у каждого раздела своя отдельная обложка.
const COVER_PHOTOS = {
  home: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=85",
  games: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=85",
  cinema: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=85",
  daily_challenge: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=85",
  date_idea: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85",
  topic: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=85",
  compliment: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85",
  daily_letter: "https://images.unsplash.com/photo-1518621012118-9b9c2f6b5c2b?auto=format&fit=crop&w=1200&q=85",
  love_quest: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=85",
  history: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85",
  goodnight: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85",
  hurt_menu: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=85",
  romance: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1200&q=85",
  fight: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=85",
  hurt: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=85",
  attention: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=85",
  choose_you: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=85",
  made_up: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85",
}
const HOME_CAPTION = "💗 НАША ИСТОРИЯ\n━━━━━━━━━━━━━━━━━━\nПРИВАТНОЕ ПРОСТРАНСТВО ДЛЯ ДВОИХ\n\nНежность • воспоминания • игры • маленькие сюрпризы\n\nЗдесь каждый выбор открывает отдельную атмосферу. Создавайте свои моменты вместе.\n\n❤️ Мохаммад  ×  Любовь\n🔒 Только для вас двоих"

async function sendChoice(ctx, key, caption, reply_markup = backMenu()) {
  const photo = COVER_PHOTOS[key] || COVER_PHOTOS.home
  return ctx.replyWithPhoto(photo, { caption, reply_markup })
}

const mainMenu = () =>
  new InlineKeyboard()
    .text("🎮 Игры", "games_menu").row()
    .text("🎬 Кино вдвоём", "couple_cinema_v3").row()
    .text("⚡ Задание дня", "daily_challenge").row()
    .text("🎲 Идея для свидания", "date_idea").row()
    .text("💬 Тема для двоих", "topic").row()
    .text("🌷 Комплимент", "compliment").row()
    .text("💌 Секретное письмо", "daily_letter").row()
    .text("💎 Наш квест", "love_quest").row()
    .text("📚 Наша история", "history").row()
    .text("🌙 На ночь", "goodnight").row()
    .text("💗 Наши чувства", "hurt_menu").row()
    .text("✨ Особые слова", "romance")

const backMenu = () => new InlineKeyboard().text("🏠 ГЛАВНОЕ МЕНЮ", "home")

const sendHome = (ctx) =>
  ctx.replyWithPhoto(COVER_PHOTOS.home, {
    caption: HOME_CAPTION,
    reply_markup: mainMenu(),
  })

const hurtMenu = () =>
  new InlineKeyboard()
    .text("😢 У нас произошла ссора", "fight")
    .row()
    .text("💔 Мне стало обидно", "hurt")
    .row()
    .text("🥺 Мне не хватило внимания", "attention")
    .row()
    .text("❤️ Я выбираю тебя", "choose_you")
    .row()
    .text("🌹 Мы помирились", "made_up")
    .row()
    .text("📖 Посмотреть нашу историю", "history")
    .row()
    .text("↩️ Назад", "home")

const pick = (items) => items[Math.floor(Math.random() * items.length)]

// Перемешиваем библиотеку и выдаём каждый вариант один раз, пока список не закончится.
const contentPools = new Map()
function pickFresh(category, items) {
  let pool = contentPools.get(category)
  if (!pool || pool.length === 0) {
    pool = [...items]
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[pool[i], pool[j]] = [pool[j], pool[i]]
    }
    contentPools.set(category, pool)
  }
  return pool.pop()
}


const dateIdeas = [
  "🌅 Устройте прогулку на рассвете и выберите место, которое станет вашим.",
  "🍓 Купите друг другу по необычному десерту и устройте слепую дегустацию.",
  "🎬 Выберите фильм из детства каждого и посмотрите оба по очереди.",
  "📷 Повторите старую совместную фотографию в том же стиле.",
  "🧺 Устройте пикник даже дома: плед, фрукты и любимая музыка.",
  "🗺️ Каждый тайно выбирает точку на карте, а затем вы решаете, куда отправиться.",
  "🎨 Нарисуйте друг друга за пять минут и обменяйтесь рисунками.",
  "🎤 Спойте вместе любимую песню, даже если не умеете попадать в ноты.",
  "🍕 Приготовьте пиццу, где каждый отвечает за половину начинки.",
  "🌃 Прогуляйтесь вечером и найдите три красивых места для будущих фото.",
  "📚 Зайдите в книжный и выберите друг другу книгу по обложке.",
  "🧩 Соберите пазл или сыграйте в настольную игру без телефонов.",
  "☕ Сходите за напитком, которого никогда раньше не пробовали.",
  "💌 Оставьте друг другу маленькие записки в неожиданных местах.",
  "🌻 Купите цветок и вместе выберите ему место дома.",
  "🚆 Запланируйте короткую поездку в незнакомый район или соседний город.",
  "🍳 Приготовьте завтрак друг для друга и поставьте оценку с улыбкой.",
  "🎧 Устройте музыкальную дуэль: по очереди включайте песни под настроение.",
  "🌧️ Если идёт дождь, устройте уютный вечер с чаем и разговорами.",
  "🕯️ Ужин при мягком свете: приготовьте простое блюдо и красиво накройте стол.",
  "🛍️ Найдите друг другу небольшой подарок с ограниченным бюджетом.",
  "🌌 Посмотрите на ночное небо и придумайте названия созвездиям.",
  "🏛️ Посетите музей, выставку или красивое историческое место.",
  "🍦 Попробуйте три вкуса мороженого и выберите общий фаворит.",
  "📝 Напишите список из десяти вещей, которые хотите попробовать вместе.",
  "🚲 Покатайтесь на велосипедах или самокатах по новому маршруту.",
  "🧁 Украсьте десерт друг для друга, не показывая результат заранее.",
  "🌿 Посетите парк и устройте фотопрогулку на тему одного цвета.",
  "🎲 Сыграйте в «правда или вопрос», выбирая только добрые темы.",
  "🧸 Выберите смешную игрушку или сувенир, который станет вашим символом."
]

const dailyChallenges = [
  "Сегодня каждый назовёт три качества другого, которыми искренне восхищается. ❤️",
  "Отправьте друг другу голосовое сообщение с пожеланием хорошего дня. 🎙️",
  "Проведите 20 минут вместе без телефонов и спешки. 📵",
  "Спросите: «Что сегодня могло бы сделать тебя счастливее?» и внимательно выслушайте. 💗",
  "Вспомните начало вашей истории и расскажите, что запомнилось сильнее всего. 🌷",
  "Сделайте друг другу по одному маленькому доброму делу. 🤍",
  "Придумайте секретное слово, которое означает «мне нужна твоя поддержка». 🔐",
  "Назовите одну общую мечту и первый маленький шаг к ней. ✨",
  "Похвалите друг друга за поступок, который часто остаётся незамеченным. 🌹",
  "Обменяйтесь любимыми песнями и объясните, что в них трогает. 🎶",
  "Сегодня вместо спора попробуйте сначала пересказать чувства друг друга. 🕊️",
  "Устройте пять минут искренней благодарности — без шуток и отвлечений. 💌",
  "Спросите друг друга о самом тёплом воспоминании этого месяца. ☀️",
  "Придумайте вашу традицию на каждое воскресенье. 🌸",
  "Скажите друг другу, в какой момент вы особенно почувствовали поддержку. 🤗",
  "Составьте список из пяти мест, куда хотите сходить вдвоём. 🗺️",
  "Проведите вечер без критики: только поддержка, юмор и добрые слова. 😊",
  "Расскажите друг другу о маленьком страхе и о том, какая поддержка нужна. ❤️",
  "Каждый выберет одно фото, которое напоминает о другом, и объяснит почему. 📸",
  "Напишите по одному обещанию заботиться о себе и об отношениях. 💞"
]

const topics = [
  "💬 Какой момент нашей истории ты хотела бы пережить ещё раз?",
  "💬 Что для тебя означает чувствовать себя в безопасности рядом с человеком?",
  "💬 Какой маленький знак внимания способен изменить твой день?",
  "💬 Как бы выглядел наш идеальный выходной без ограничений?",
  "💬 Какую страну или город ты мечтаешь исследовать вместе?",
  "💬 Что ты давно хотела попробовать, но пока откладывала?",
  "💬 Какая песня лучше всего описывает твоё настроение сегодня?",
  "💬 Какую семейную или личную традицию ты хотела бы сохранить?",
  "💬 Что помогает тебе быстрее всего успокоиться после тяжёлого дня?",
  "💬 Как ты понимаешь, что тебя действительно слушают?",
  "💬 Какой подарок без денег был бы для тебя самым ценным?",
  "💬 Что смешное ты помнишь из своего детства?",
  "💬 Какой навык ты хотела бы освоить вместе со мной?",
  "💬 Что для тебя важнее в отношениях: слова, поступки или время вместе — и почему?",
  "💬 Какой вечер ты назвала бы идеальным?",
  "💬 Какой наш общий маленький ритуал тебе нравится больше всего?",
  "💬 О чём ты мечтаешь, но редко говоришь вслух?",
  "💬 Что помогает тебе почувствовать, что тебя ценят?",
  "💬 Какой самый спонтанный поступок ты хотела бы совершить?",
  "💬 Если бы мы сняли фильм о нас, как бы он назывался?",
  "💬 Какой запах или вкус напоминает тебе о счастливом моменте?",
  "💬 Как ты предпочитаешь получать поддержку, когда расстроена?",
  "💬 Какой вопрос ты хотела бы, чтобы я задавал чаще?",
  "💬 Что нового ты узнала о себе за последний год?",
  "💬 Какую привычку нам стоит создать вместе?",
  "💬 Какой день из прошлого ты хотела бы повторить?",
  "💬 Что делает обычный дом по-настоящему уютным?",
  "💬 Какой комплимент тебе особенно приятно слышать?",
  "💬 Как мы можем лучше понимать друг друга во время разногласий?",
  "💬 Какое приключение ты хотела бы добавить в нашу общую историю?"
]

const romanceWords = [
  "❤️ Если бы мне снова пришлось выбирать, я бы снова выбрал возможность узнавать тебя и беречь то хорошее, что между нами.",
  "🌷 Ты не обязана каждый день быть сильной. Рядом должно быть место, где можно просто быть собой.",
  "💌 Мне хочется собирать с тобой не идеальные кадры, а настоящие моменты — смешные, тихие и счастливые.",
  "✨ Самое красивое в близости — когда можно говорить честно и не бояться быть понятым неправильно.",
  "🌹 Я хочу не только говорить красивые слова, но и подтверждать их вниманием и поступками.",
  "💗 Пусть у нас будет больше разговоров по душам, совместного смеха и поводов гордиться друг другом.",
  "☀️ Ты напоминаешь мне, что счастье иногда прячется в простом сообщении и искренней улыбке.",
  "🤍 Мне важно, чтобы рядом со мной ты чувствовала уважение, свободу и тепло.",
  "🌙 Даже самый обычный день становится особенным, когда в нём есть немного твоего света.",
  "🫶 Я хочу узнавать тебя снова и снова — твои мечты, мысли, перемены и маленькие радости.",
  "💞 Пусть наша история будет не без ошибок, а с умением слышать, прощать и становиться ближе.",
  "🌸 Ты заслуживаешь нежности не только по праздникам, а в самые обычные дни.",
  "💫 Иногда лучшее признание — это остаться рядом, внимательно выслушать и помочь.",
  "💖 Мне нравится мечтать о будущем, в котором мы создаём много добрых воспоминаний.",
  "🌻 Спасибо за твою искренность, за улыбки и за моменты, которые хочется хранить."
]

const compliments = [
  "🌷 В тебе удивительно сочетаются нежность и сила.",
  "❤️ Твоя улыбка умеет делать день светлее.",
  "✨ С тобой даже простые разговоры становятся особенными.",
  "💗 У тебя есть редкий дар — оставлять после себя тепло.",
  "🌹 Твоя искренность намного ценнее любых красивых слов.",
  "😊 Мне нравится, как ты умеешь замечать маленькие радости.",
  "🤍 Ты достойна уважения, заботы и спокойной любви.",
  "🌸 В тебе есть своя неповторимая красота.",
  "💌 Твои мысли и мечты заслуживают того, чтобы их внимательно слушали.",
  "☀️ Ты способна вдохновлять, даже не замечая этого.",
  "🫶 Рядом с тобой хочется становиться внимательнее и добрее.",
  "🌼 Твоя индивидуальность — не то, что нужно менять, а то, что стоит ценить.",
  "💫 Ты умеешь придавать смысл самым обычным моментам.",
  "🥰 У тебя очень тёплая энергетика.",
  "❤️ Мне дорого то, какая ты настоящая."
]

const questLevels = [
  {
    "title": "Уровень 1 — Искра",
    "task": "Расскажите друг другу, что первым привлекло ваше внимание и какой момент знакомства запомнился."
  },
  {
    "title": "Уровень 2 — Доверие",
    "task": "Каждый назовёт одну вещь, которая помогает ему чувствовать доверие, и одну просьбу о поддержке."
  },
  {
    "title": "Уровень 3 — Общие воспоминания",
    "task": "Выберите по одному любимому совместному воспоминанию и расскажите его с деталями."
  },
  {
    "title": "Уровень 4 — Мечты",
    "task": "Назовите по одной мечте на ближайший год и придумайте первый реальный шаг."
  },
  {
    "title": "Уровень 5 — Забота",
    "task": "Спросите друг друга, какая забота особенно важна в трудный день, и запомните ответ."
  },
  {
    "title": "Уровень 6 — Приключение",
    "task": "Запланируйте небольшое новое занятие или место, которое попробуете вместе."
  },
  {
    "title": "Уровень 7 — Наш выбор",
    "task": "Скажите друг другу, что хотите продолжать создавать вместе, и придумайте ваше личное обещание."
  }
]

function dailyChallengeForToday() {
  const date = moscowDate()
  const dayNumber = Math.floor(date.getTime() / 86400000)
  const allChallenges = [...dailyChallenges, ...extraChallenges]
  return allChallenges[((dayNumber % allChallenges.length) + allChallenges.length) % allChallenges.length]
}

const dateIdeaKeyboard = () =>
  new InlineKeyboard().text("🎲 Ещё идея", "date_idea").row().text("💗 В главное меню", "home")

function dateLabel(value) {
  return new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Europe/Moscow",
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(value))
}

async function sendHistory(ctx) {
  const state = await getState()
  const recent = state.events.slice(-8).reverse()
  const lines = recent.length
    ? recent.map((event) => `• ${dateLabel(event.at)} — ${event.label}`).join("\n")
    : "Пока здесь пусто. Пусть в нашей истории будет больше тёплых моментов. ❤️"
  const text = [
    "📖 НАША ИСТОРИЯ",
    "━━━━━━━━━━━━━━",
    "",
    `😢 Ссор: ${state.fights}`,
    `💔 Ситуаций, когда было обидно: ${state.hurts}`,
    `🌹 Примирений: ${state.reconciliations}`,
    "",
    "Последние события:",
    lines,
    "",
    "Каждую трудность можно пройти, если слышать и беречь друг друга. ❤️",
  ].join("\n")
  await ctx.replyWithPhoto(COVER_PHOTOS.history, { caption: text, reply_markup: backMenu() })
}

export function registerCommands(bot) {
  registerCinema(bot)
  registerGames(bot)
  bot.callbackQuery("daily_letter", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.replyWithPhoto(COVER_PHOTOS.daily_letter, {
      caption: `💌 ТВОЁ СЕКРЕТНОЕ ПОСЛАНИЕ\n━━━━━━━━━━━━━━\n\n${dailyMessageFor(moscowDate())}\n\nС теплом и нежностью ❤️`,
      reply_markup: backMenu(),
    })
  })

  bot.command("start", async (ctx) => {
    await sendHome(ctx)
  })

  bot.command("menu", async (ctx) => {
    await sendHome(ctx)
  })

  bot.command("help", (ctx) =>
    ctx.reply("🎮 DUO ARCADE — команды:\n/start или /menu — открыть главное меню\n/history — архив событий\n/id — показать Chat ID для настройки ежедневных писем."),
  )

  bot.command("id", (ctx) =>
    ctx.reply(`Chat ID: ${ctx.chat.id}\nYour ID: ${ctx.from?.id ?? "unknown"}\n\nПередай этот Chat ID владельцу бота для настройки ежедневной отправки. Не публикуй его в открытом доступе.`),
  )

  bot.command("history", sendHistory)

  bot.callbackQuery("home", async (ctx) => {
    await ctx.answerCallbackQuery()
    await sendHome(ctx)
  })

  bot.callbackQuery("history", async (ctx) => {
    await ctx.answerCallbackQuery()
    await sendHistory(ctx)
  })

  bot.callbackQuery("compliment", async (ctx) => {
    await ctx.answerCallbackQuery()
    await sendChoice(ctx, "compliment", "🌷 КОМПЛИМЕНТ ДЛЯ ТЕБЯ\n━━━━━━━━━━━━━━\n\n" + pickFresh("compliments", [...compliments, ...extraCompliments]))
  })

  bot.callbackQuery("daily_challenge", async (ctx) => {
    await ctx.answerCallbackQuery()
    await sendChoice(ctx, "daily_challenge",
      `✨ ЗАДАНИЕ ДНЯ\n━━━━━━━━━━━━━━\n\n${dailyChallengeForToday()}\n\nМаленькие шаги делают любовь крепче. ❤️`,
    )
  })

  bot.callbackQuery("date_idea", async (ctx) => {
    await ctx.answerCallbackQuery()
    await sendChoice(ctx, "date_idea",
      `🎲 ИДЕЯ ДЛЯ ВАШЕГО СВИДАНИЯ\n━━━━━━━━━━━━━━\n\n${pickFresh("dates", [...dateIdeas, ...extraDates])}\n\nГлавное — быть рядом и создавать свои воспоминания. 💗`,
      dateIdeaKeyboard(),
    )
  })

  bot.callbackQuery("topic", async (ctx) => {
    await ctx.answerCallbackQuery()
    await sendChoice(ctx, "topic", "💬 ТЕМА ДЛЯ ВАС ДВОИХ\n━━━━━━━━━━━━━━\n\n" + pickFresh("topics", [...topics, ...extraTopics]))
  })

  bot.callbackQuery("romance", async (ctx) => {
    await ctx.answerCallbackQuery()
    await sendChoice(ctx, "romance", "✨ ОСОБЫЕ СЛОВА\n━━━━━━━━━━━━━━\n\n" + pickFresh("romance", [...romanceWords, ...extraLoveWords]))
  })

  bot.callbackQuery("goodnight", async (ctx) => {
    await ctx.answerCallbackQuery()
    await sendChoice(ctx, "goodnight", pick([
      "🌙 Спокойной ночи, Любовь. Пусть тебе приснятся самые добрые сны. Отдыхай и помни, что ты очень дорога. ❤️",
      "Пусть ночь подарит тебе спокойствие, а утро встретит улыбкой. Сладких снов. 🌹",
      "Закрывай глазки и отпускай все тревоги. Завтра будет новый день и новые поводы для радости. 💗",
    ]))
  })


  bot.callbackQuery("love_quest", async (ctx) => {
    await ctx.answerCallbackQuery()
    const state = await getState()
    const level = Math.min(state.questLevel || 0, questLevels.length)
    if (level >= questLevels.length) {
      return sendChoice(ctx, "love_quest", "💎 КВЕСТ ПРОЙДЕН! Вы собрали семь глав нашей истории. Самая главная награда — ваши общие воспоминания. ❤️")
    }
    const current = questLevels[level]
    await sendChoice(ctx, "love_quest", `💎 ТАЙНА НАШЕЙ ЛЮБВИ\n━━━━━━━━━━━━━━\n\n${current.title}\n\n${current.task}\n\nПройдите задание вместе, а затем нажмите кнопку ниже.\n\nПрогресс: ${level}/7 ❤️`,
      new InlineKeyboard().text("✅ Мы прошли этот уровень", "quest_complete").row().text("🏠 В меню", "home")
    )
  })

  bot.callbackQuery("quest_complete", async (ctx) => {
    await ctx.answerCallbackQuery()
    const state = await addQuestProgress()
    const level = Math.min(state.questLevel || 0, questLevels.length)
    const message = level >= questLevels.length
      ? "🎉 Вы прошли все семь уровней! Ваш финальный сюрприз: придумайте вашу личную фразу, которая будет означать «мы — команда». 💎❤️"
      : `🌟 Уровень пройден! Теперь открыт следующий: ${questLevels[level].title}.\n\nНажми «Тайна нашей любви», чтобы продолжить. 💗`
    await sendChoice(ctx, "love_quest", message, new InlineKeyboard().text("💎 Продолжить квест", "love_quest").row().text("💗 В меню", "home"))
  })

  bot.callbackQuery("hurt_menu", async (ctx) => {
    await ctx.answerCallbackQuery()
    const state = await getState()
    await sendChoice(ctx, "hurt_menu",
      `🥺 НАШИ ЧУВСТВА ВАЖНЫ\n━━━━━━━━━━━━━━\n\n😢 Ссор: ${state.fights} • 💔 Обид: ${state.hurts} • 🌹 Примирений: ${state.reconciliations}\n\nДаже если что-то пошло не так, давай постараемся услышать друг друга. ❤️`,
      hurtMenu(),
    )
  })

  const actions = {
    fight: {
      label: "Отметили ссору",
      message: "😢 Мне жаль, что мы поссорились. Давай немного успокоимся, выслушаем друг друга и попробуем решить всё без взаимных упрёков. Твои чувства важны для меня. ❤️",
      track: "fight",
    },
    hurt: {
      label: "Отметили обиду",
      message: "💔 Мне важно знать, что тебя задело. Расскажи о своих чувствах — я хочу понять тебя, а не спорить с тобой. ❤️",
      track: "hurt",
    },
    attention: {
      label: "Поговорили о нехватке внимания",
      track: "note",
      message: "🥺 Ты заслуживаешь внимания и заботы. Давай поговорим о том, чего тебе не хватило, и постараемся стать ближе. 💗",
    },
    choose_you: {
      label: "Выбрали друг друга",
      track: "note",
      message: "❤️ Давай просто поговорим и всё решим вместе. Я не хочу ссориться — я хочу беречь наши отношения и выбирать тебя. Эта кнопка не увеличивает счётчик ссор.",
    },
    made_up: {
      label: "Отметили примирение",
      message: "🌹 Я рад, что мы помирились. Давай оставим обиды позади и будем внимательнее друг к другу. Обнимаю. ❤️",
      track: "reconciliation",
    },
  }

  for (const [key, action] of Object.entries(actions)) {
    bot.callbackQuery(key, async (ctx) => {
      await ctx.answerCallbackQuery()
      if (action.track) await addEvent(action.track, action.label)
      await sendChoice(ctx, key, action.message, hurtMenu())
    })
  }
}
