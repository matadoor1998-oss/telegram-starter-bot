import { InlineKeyboard } from "grammy"
import { dailyMessageFor, moscowDate } from "./messages.js"
import { addEvent, getState } from "./store.js"

// Единая нежно-розовая романтическая тема.
// Telegram не позволяет менять оформление приложения, поэтому используем
// собственную обложку, подписи и единый стиль сообщений.
const COVER_PHOTO = "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85"
const HOME_CAPTION = "💕 НАША МАЛЕНЬКАЯ ВСЕЛЕННАЯ 💕\n\nМесто, где каждый день тебя ждут нежность, тёплые слова и маленькие сюрпризы.\n\nВыбери настроение ниже 🌷"

const mainMenu = () =>
  new InlineKeyboard()
    .text("💌 Секретное послание", "daily_letter")
    .row()
    .text("❤️ Комплимент дня", "compliment")
    .row()
    .text("💬 Тема для двоих", "topic")
    .row()
    .text("✨ Задание дня", "daily_challenge")
    .row()
    .text("🎲 Идея свидания", "date_idea")
    .row()
    .text("🌹 Романтические слова", "romance")
    .row()
    .text("🌙 Доброй ночи", "goodnight")
    .row()
    .text("🥺 Наши чувства", "hurt_menu")
    .row()
    .text("📖 Наша история", "history")

const backMenu = () => new InlineKeyboard().text("💗 Вернуться в нашу вселенную", "home")

const sendHome = (ctx) =>
  ctx.replyWithPhoto(COVER_PHOTO, {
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

const dateIdeas = [
  "🌅 Встретьте закат вместе: возьмите чай или кофе и найдите красивое место.",
  "🍓 Устройте домашнее мини-свидание: фрукты, любимый фильм и телефоны на беззвучном режиме.",
  "🚶‍♀️🚶‍♂️ Прогуляйтесь без маршрута и по очереди выбирайте, куда свернуть.",
  "🍳 Приготовьте вместе новое блюдо. Главное — веселиться, даже если что-то пойдёт не по плану.",
  "📸 Сделайте по три фотографии того, что напоминает вам друг о друге.",
  "🎶 Составьте общий плейлист: по пять песен от каждого и расскажите, почему выбрали их.",
  "☕ Устройте свидание в любимой кофейне и задайте друг другу три необычных вопроса.",
  "🌌 Посмотрите на звёзды или ночной город и поделитесь одной общей мечтой.",
  "💌 Напишите друг другу короткие записки с благодарностью и обменяйтесь ими.",
  "🎲 Сыграйте в игру: задавайте вопросы о ваших мечтах, детстве и смешных воспоминаниях.",
  "🧁 Купите или приготовьте десерт и устройте дегустацию с оценками.",
  "🗺️ Выберите место на карте, где ещё не были, и запланируйте маленькое приключение."
]

const dailyChallenges = [
  "Сегодня скажите друг другу по одной вещи, за которую вы благодарны. ❤️",
  "Отправьте друг другу неожиданное тёплое сообщение без повода. 💌",
  "Выделите 15 минут только друг для друга — без телефонов и отвлечений. 🌷",
  "Вспомните самое смешное совместное воспоминание и расскажите его заново. 😊",
  "Спросите друг друга: «Что я могу сделать, чтобы тебе сегодня стало легче?» 💗",
  "Сделайте маленький знак внимания, не ожидая ничего взамен. 🌹",
  "Поделитесь одной мечтой, которую хотели бы исполнить вместе. ✨",
  "Похвалите друг друга за что-то конкретное — не только за внешность. ❤️",
  "Устройте короткую прогулку или совместный чай и поговорите по душам. ☕",
  "Скажите друг другу одну вещь, которую вы давно хотели, но стеснялись сказать. 💕",
  "Выберите песню, которая напоминает о ваших отношениях, и объясните почему. 🎶",
  "Сегодня постарайтесь сначала выслушать, а потом отвечать. Это тоже забота. 🤍",
  "Обнимитесь чуть дольше обычного или отправьте крепкое виртуальное объятие. 🤗",
  "Вместе придумайте маленькую традицию только для вас двоих. 🌸"
]

function dailyChallengeForToday() {
  const date = moscowDate()
  const dayNumber = Math.floor(date.getTime() / 86400000)
  return dailyChallenges[((dayNumber % dailyChallenges.length) + dailyChallenges.length) % dailyChallenges.length]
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
  await ctx.reply(text, { reply_markup: backMenu() })
}

export function registerCommands(bot) {
  bot.callbackQuery("daily_letter", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.replyWithPhoto(COVER_PHOTO, {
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
    ctx.reply("💕 Команды нашего уголка:\n/start или /menu — открыть красивое меню\n/history — наша история и статистика\n/id — показать Chat ID для настройки ежедневных писем."),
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
    await ctx.reply(pick([
      "🌷 Ты умеешь делать обычный день особенным. ❤️",
      "Твоя улыбка — маленькое чудо, которое хочется видеть каждый день. 🌷",
      "В тебе есть что-то такое, от чего на душе становится теплее. 💗",
      "Ты прекрасна не только внешне — у тебя особенная душа. 🌹",
      "Твоя доброта и искренность делают мир вокруг светлее. ✨",
      "Мне хочется, чтобы ты чаще видела себя такой прекрасной, какой тебя видят любящие тебя люди. ❤️",
    ]), { reply_markup: backMenu() })
  })

  bot.callbackQuery("daily_challenge", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply(
      `✨ ЗАДАНИЕ ДНЯ\n━━━━━━━━━━━━━━\n\n${dailyChallengeForToday()}\n\nМаленькие шаги делают любовь крепче. ❤️`,
      { reply_markup: backMenu() },
    )
  })

  bot.callbackQuery("date_idea", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply(
      `🎲 ИДЕЯ ДЛЯ ВАШЕГО СВИДАНИЯ\n━━━━━━━━━━━━━━\n\n${pick(dateIdeas)}\n\nГлавное — быть рядом и создавать свои воспоминания. 💗`,
      { reply_markup: dateIdeaKeyboard() },
    )
  })

  bot.callbackQuery("topic", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply(pick([
      "💬 Какое наше воспоминание заставляет тебя улыбаться?",
      "💬 Как выглядел бы идеальный день, проведённый только вдвоём?",
      "💬 Какую маленькую мечту нам хотелось бы исполнить вместе?",
      "💬 Что помогает тебе почувствовать себя любимой и нужной?",
      "💬 Какую традицию только для нас двоих ты хотела бы придумать?",
      "💬 Какой самый простой совместный момент делает тебя счастливой?",
    ]), { reply_markup: backMenu() })
  })

  bot.callbackQuery("romance", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply(pick([
      "Если бы мне каждый день давали возможность выбрать самое дорогое, я бы снова выбрал возможность дарить тебе улыбку. ❤️",
      "Пусть между нами бывают разные дни, но моё желание беречь тепло между нами остаётся. 🌹",
      "Ты — та самая мысль, от которой даже обычный день становится светлее. 💌",
      "Любовь — это не только красивые слова, но и желание каждый день быть внимательнее друг к другу. ❤️",
      "Я хочу, чтобы рядом со мной ты могла быть собой — без страха, сомнений и необходимости притворяться. 🌷",
    ]), { reply_markup: backMenu() })
  })

  bot.callbackQuery("goodnight", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply(pick([
      "🌙 Спокойной ночи, Любовь. Пусть тебе приснятся самые добрые сны. Отдыхай и помни, что ты очень дорога. ❤️",
      "Пусть ночь подарит тебе спокойствие, а утро встретит улыбкой. Сладких снов. 🌹",
      "Закрывай глазки и отпускай все тревоги. Завтра будет новый день и новые поводы для радости. 💗",
    ]), { reply_markup: backMenu() })
  })

  bot.callbackQuery("hurt_menu", async (ctx) => {
    await ctx.answerCallbackQuery()
    const state = await getState()
    await ctx.reply(
      `🥺 НАШИ ЧУВСТВА ВАЖНЫ\n━━━━━━━━━━━━━━\n\n😢 Ссор: ${state.fights} • 💔 Обид: ${state.hurts} • 🌹 Примирений: ${state.reconciliations}\n\nДаже если что-то пошло не так, давай постараемся услышать друг друга. ❤️`,
      { reply_markup: hurtMenu() },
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
      await ctx.reply(action.message, { reply_markup: hurtMenu() })
    })
  }
}
