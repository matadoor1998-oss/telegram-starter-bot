import { InlineKeyboard } from "grammy"
import { dailyMessageFor, moscowDate } from "./messages.js"
import { addEvent, getState } from "./store.js"

const mainMenu = () =>
  new InlineKeyboard()
    .text("💌 Секретное послание", "daily_letter")
    .row()
    .text("❤️ Комплимент дня", "compliment")
    .row()
    .text("💬 Тема для двоих", "topic")
    .row()
    .text("🌹 Романтические слова", "romance")
    .row()
    .text("🌙 Доброй ночи", "goodnight")
    .row()
    .text("🥺 Наши обиды", "hurt_menu")
    .row()
    .text("📖 Наша история", "history")

const backMenu = () => new InlineKeyboard().text("❤️ На главную", "home")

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
    "📖 Наша история",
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
    await ctx.reply(`💌 Секретное послание\n\n${dailyMessageFor(moscowDate())}`, {
      reply_markup: backMenu(),
    })
  })

  bot.command("start", (ctx) =>
    ctx.reply(
      "❤️ Для Любови ❤️\nМаленькие радости каждый день\n\nПривет, Любовь! 🌷 Я приготовил для тебя маленькие знаки внимания. Выбирай настроение в меню — каждая кнопка откроет отдельное послание:",
      { reply_markup: mainMenu() },
    ),
  )

  bot.command("menu", (ctx) =>
    ctx.reply("❤️ Для Любови ❤️\nМаленькие радости каждый день", {
      reply_markup: mainMenu(),
    }),
  )

  bot.command("help", (ctx) =>
    ctx.reply("Команды бота:\n/start или /menu — открыть меню\n/history — наша история и статистика\n/id — показать Chat ID для настройки ежедневных писем."),
  )

  bot.command("id", (ctx) =>
    ctx.reply(`Chat ID: ${ctx.chat.id}\nYour ID: ${ctx.from?.id ?? "unknown"}\n\nПередай этот Chat ID владельцу бота для настройки ежедневной отправки. Не публикуй его в открытом доступе.`),
  )

  bot.command("history", sendHistory)

  bot.callbackQuery("home", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply("❤️ Для Любови ❤️\nМаленькие радости каждый день", {
      reply_markup: mainMenu(),
    })
  })

  bot.callbackQuery("history", async (ctx) => {
    await ctx.answerCallbackQuery()
    await sendHistory(ctx)
  })

  bot.callbackQuery("compliment", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply(pick([
      "Ты умеешь делать обычный день особенным. ❤️",
      "Твоя улыбка — маленькое чудо, которое хочется видеть каждый день. 🌷",
      "В тебе есть что-то такое, от чего на душе становится теплее. 💗",
      "Ты прекрасна не только внешне — у тебя особенная душа. 🌹",
      "Твоя доброта и искренность делают мир вокруг светлее. ✨",
      "Мне хочется, чтобы ты чаще видела себя такой прекрасной, какой тебя видят любящие тебя люди. ❤️",
    ]), { reply_markup: backMenu() })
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
      "Спокойной ночи, Любовь. 🌙 Пусть тебе приснятся самые добрые сны. Отдыхай и помни, что ты очень дорога. ❤️",
      "Пусть ночь подарит тебе спокойствие, а утро встретит улыбкой. Сладких снов. 🌹",
      "Закрывай глазки и отпускай все тревоги. Завтра будет новый день и новые поводы для радости. 💗",
    ]), { reply_markup: backMenu() })
  })

  bot.callbackQuery("hurt_menu", async (ctx) => {
    await ctx.answerCallbackQuery()
    const state = await getState()
    await ctx.reply(
      `🥺 Наши чувства важны\n\n😢 Ссор: ${state.fights} • 💔 Обид: ${state.hurts} • 🌹 Примирений: ${state.reconciliations}\n\nДаже если что-то пошло не так, давай постараемся услышать друг друга. ❤️`,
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
