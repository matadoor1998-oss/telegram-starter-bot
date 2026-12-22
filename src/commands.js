import { InlineKeyboard } from "grammy"
import { dailyMessageFor, moscowDate } from "./messages.js"

const mainMenu = () =>
  new InlineKeyboard()
    .text("❤️ Комплимент дня", "compliment")
    .row()
    .text("💬 Тема для двоих", "topic")
    .row()
    .text("🌹 Романтические слова", "romance")
    .row()
    .text("🌙 Доброй ночи", "goodnight")
    .row()
    .text("🥺 Наши обиды", "hurt_menu")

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
    .text("↩️ Назад", "home")

const pick = (items) => items[Math.floor(Math.random() * items.length)]

export function registerCommands(bot) {
  bot.callbackQuery("daily_letter", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply(dailyMessageFor(moscowDate()), { reply_markup: backMenu() })
  })

  bot.command("start", (ctx) =>
    ctx.reply(
      "❤️ Для Любови ❤️\nМаленькие радости каждый день\n\nПривет, Любовь! 🌷 Сегодня прекрасный день, и я приготовил для тебя кое-что особенное. Выбери то, что поднимет тебе настроение:",
      { reply_markup: mainMenu() },
    ),
  )

  bot.command("menu", (ctx) =>
    ctx.reply("❤️ Для Любови ❤️\nМаленькие радости каждый день", {
      reply_markup: mainMenu(),
    }),
  )

  bot.command("help", (ctx) =>
    ctx.reply("Нажми /menu, чтобы открыть романтическое меню.\n/id — показать Chat ID."),
  )

  bot.command("id", (ctx) =>
    ctx.reply(`Chat ID: ${ctx.chat.id}\nYour ID: ${ctx.from?.id ?? "unknown"}`),
  )

  bot.callbackQuery("home", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply("❤️ Для Любови ❤️\nМаленькие радости каждый день", {
      reply_markup: mainMenu(),
    })
  })

  bot.callbackQuery("compliment", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply(
      pick([
        "Ты умеешь делать обычный день особенным. ❤️",
        "Твоя улыбка — маленькое чудо, которое хочется видеть каждый день. 🌷",
        "В тебе есть что-то такое, от чего на душе становится теплее. 💗",
        "Ты прекрасна не только внешне — у тебя особенная душа. 🌹",
      ]),
      { reply_markup: backMenu() },
    )
  })

  bot.callbackQuery("topic", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply(
      pick([
        "💬 Какое наше воспоминание заставляет тебя улыбаться?",
        "💬 Как выглядел бы идеальный день, проведённый только вдвоём?",
        "💬 Какую маленькую мечту нам хотелось бы исполнить вместе?",
        "💬 Что помогает тебе почувствовать себя любимой и нужной?",
      ]),
      { reply_markup: backMenu() },
    )
  })

  bot.callbackQuery("romance", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply(
      pick([
        "Если бы мне каждый день давали возможность выбрать самое дорогое, я бы снова выбрал возможность дарить тебе улыбку. ❤️",
        "Пусть между нами бывают разные дни, но моё желание беречь тепло между нами остаётся. 🌹",
        "Ты — та самая мысль, от которой даже обычный день становится светлее. 💌",
      ]),
      { reply_markup: backMenu() },
    )
  })

  bot.callbackQuery("goodnight", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply(
      "Спокойной ночи, Любовь. 🌙 Пусть тебе приснятся самые добрые сны. Отдыхай, улыбайся и помни, что ты очень дорога. ❤️",
      { reply_markup: backMenu() },
    )
  })

  bot.callbackQuery("hurt_menu", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply("🥺 Наши обиды\n\n0 ссор • 0 обид\n\nДаже если что-то пошло не так, давай постараемся услышать друг друга. ❤️", {
      reply_markup: hurtMenu(),
    })
  })

  const comfort = {
    fight: "😢 Мне жаль, что мы поссорились. Давай немного успокоимся, выслушаем друг друга и попробуем решить всё без взаимных упрёков. ❤️",
    hurt: "💔 Мне важно знать, что тебя задело. Расскажи о своих чувствах — я хочу понять тебя, а не спорить с тобой. ❤️",
    attention: "🥺 Ты заслуживаешь внимания и заботы. Давай поговорим о том, чего тебе не хватило, и постараемся стать ближе. 💗",
    choose_you: "❤️ Давай просто поговорим и всё решим вместе. Я не хочу ссориться — я хочу беречь наши отношения и выбирать тебя.",
    made_up: "🌹 Я рад, что мы помирились. Давай оставим обиды позади и будем внимательнее друг к другу. Обнимаю. ❤️",
  }

  for (const [key, message] of Object.entries(comfort)) {
    bot.callbackQuery(key, async (ctx) => {
      await ctx.answerCallbackQuery()
      await ctx.reply(message, { reply_markup: hurtMenu() })
    })
  }
}
