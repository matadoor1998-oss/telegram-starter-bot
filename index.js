import http from "node:http"
import { Bot, InlineKeyboard, webhookCallback } from "grammy"
import { registerCommands } from "./src/commands.js"
import { handleCinemaRequest } from "./src/cinema-web.js"

const token = process.env.TELEGRAM_BOT_TOKEN
if (!token) {
  console.error("TELEGRAM_BOT_TOKEN is missing. Set it in the hosting environment variables.")
  process.exit(1)
}

const mode = (process.env.TELEGRAM_MODE || "polling").trim().toLowerCase()
const bot = new Bot(token)

// Добавляем кнопку возврата в главное меню ко всем сообщениям с действиями.
function addHomeButton(options = {}) {
  const next = { ...options }
  const markup = next.reply_markup
  const rows = Array.isArray(markup?.inline_keyboard)
    ? markup.inline_keyboard.map((row) => [...row])
    : []
  const alreadyHasHome = rows.some((row) => row.some((button) => button.callback_data === "home"))
  if (!alreadyHasHome) rows.push([{ text: "🏠 Главное меню", callback_data: "home" }])
  next.reply_markup = { inline_keyboard: rows }
  return next
}

// Покрываем как обычные ответы обработчиков, так и сообщения второму участнику.
const originalSendMessage = bot.api.sendMessage.bind(bot.api)
bot.api.sendMessage = (chatId, text, options = {}) =>
  originalSendMessage(chatId, text, addHomeButton(options))
const originalSendPhoto = bot.api.sendPhoto.bind(bot.api)
bot.api.sendPhoto = (chatId, photo, options = {}) =>
  originalSendPhoto(chatId, photo, addHomeButton(options))

bot.use(async (ctx, next) => {
  const originalReply = ctx.reply.bind(ctx)
  ctx.reply = (text, options = {}) => originalReply(text, addHomeButton(options))
  const originalReplyWithPhoto = ctx.replyWithPhoto.bind(ctx)
  ctx.replyWithPhoto = (photo, options = {}) => originalReplyWithPhoto(photo, addHomeButton(options))
  return next()
})

// Доступ к боту только для двух владельцев.
const ALLOWED_USER_IDS = new Set([2003972163, 1692935684])

bot.use(async (ctx, next) => {
  const userId = ctx.from?.id
  if (userId && ALLOWED_USER_IDS.has(userId)) {
    return next()
  }

  // Не даём посторонним пользоваться командами и inline-кнопками.
  if (ctx.callbackQuery) {
    await ctx.answerCallbackQuery({
      text: "🔒 Этот бот доступен только Мохаммаду и Любови.",
      show_alert: true,
    }).catch(() => {})
  } else if (ctx.chat) {
    await ctx.reply("🔒 Извините, этот бот предназначен только для Мохаммада и Любови.").catch(() => {})
  }
})

// Надёжный прямой обработчик кнопки кино на уровне приложения.
bot.callbackQuery("couple_cinema_v3", async (ctx) => {
  await ctx.answerCallbackQuery().catch(() => {})
  const base = (process.env.CINEMA_WEBAPP_URL || process.env.WEBHOOK_URL || "").trim().replace(/\/+$/, "")
  const cinemaUrl = base.startsWith("https://") ? (base.endsWith("/cinema") ? base : base + "/cinema") : ""
  const message = "🎬 НАШ КИНОТЕАТР ДЛЯ ДВОИХ\n━━━━━━━━━━━━━━━━━━\n\n" +
    (cinemaUrl ? "🍿 Прямая ссылка на сайт:\n" + cinemaUrl + "\n\nЕсли кнопка не открывается, нажмите на эту ссылку.\n\n" : "Ссылка на сайт пока не настроена.\n\n") +
    "Выберите, что хотите сделать:\n\n" +
    "🔎 Найти фильм или сериал по названию.\n" +
    "🔗 Поделиться ссылкой на готовую комнату просмотра.\n" +
    "🍿 Открыть наш сайт-кинотеатр для поиска и совместного просмотра.\n\n" +
    "❤️ Всё в одном месте — только для вас двоих.";
  const rows = []
  rows.push([{ text: "🔎 Поиск фильма или сериала", callback_data: "cinema_find" }])
  rows.push([{ text: "🔗 Ссылка на комнату", callback_data: "cinema_share_room" }])
  rows.push([{ text: "▶️ Создать комнату по ссылке на видео", callback_data: "cinema_add_video" }])
  if (cinemaUrl) rows.push([{ text: "🍿 Открыть наш сайт-кинотеатр", url: cinemaUrl }])
  rows.push([{ text: "🏠 Главное меню", callback_data: "home" }])
  await ctx.api.sendMessage(ctx.chat.id, message, { reply_markup: { inline_keyboard: rows } })
})
registerCommands(bot)

const loveChatId = process.env.LOVE_CHAT_ID

function moscowParts(date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Moscow",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date)
  return Object.fromEntries(parts.map((part) => [part.type, part.value]))
}

function millisecondsUntilNextMoscowNine() {
  const now = new Date()
  const p = moscowParts(now)
  const wallNow = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second)
  let target = Date.UTC(+p.year, +p.month - 1, +p.day, 9, 0, 0)
  if (target <= wallNow) target += 24 * 60 * 60 * 1000
  return Math.max(1000, target - wallNow)
}

function scheduleDailyLetter() {
  if (!loveChatId) {
    console.log("[letters] LOVE_CHAT_ID is not set; daily delivery is paused. Set it after the recipient sends /start and /id.")
    return
  }

  const scheduleNext = () => {
    const delay = millisecondsUntilNextMoscowNine()
    const nextAt = new Date(Date.now() + delay)
    console.log(`[letters] next notification in ${Math.round(delay / 60000)} minutes (about ${nextAt.toISOString()})`)
    setTimeout(async () => {
      try {
        await bot.api.sendMessage(loveChatId, "💌 Для тебя приготовлено новое секретное послание. Нажми на кнопку, чтобы открыть его:", {
          reply_markup: new InlineKeyboard().text("💌 Открыть моё послание", "daily_letter"),
        })
        console.log("[letters] daily notification sent")
      } catch (err) {
        console.error("[letters] could not send daily notification:", err?.description ?? err?.message ?? err)
      } finally {
        scheduleNext()
      }
    }, delay)
  }
  scheduleNext()
}

scheduleDailyLetter()

bot.catch((err) => {
  console.error("[bot] error while handling an update:", err.error ?? err)
})

function explain(err) {
  const code = err?.error_code ?? err?.response?.error_code
  if (code === 401) {
    console.error("[bot] Telegram rejected the token (401 Unauthorized). Check the token in hosting environment variables.")
  } else if (code === 404) {
    console.error("[bot] Telegram returned 404. Check that the configured token is a valid bot token.")
  } else {
    console.error("[bot] could not reach Telegram:", err?.message ?? err)
  }
}

async function main() {
  let me
  try {
    me = await bot.api.getMe()
  } catch (err) {
    explain(err)
    process.exit(1)
  }
  console.log(`[bot] logged in as @${me.username} (${mode} mode)`)

  const port = Number(process.env.PORT || 8080)
    const secret = (process.env.WEBHOOK_SECRET || "").trim() || undefined
    const webhookUrl = (process.env.WEBHOOK_URL || "").trim().replace(/\/$/, "")
    const telegramHandler = mode === "webhook" ? webhookCallback(bot, "http", { secretToken: secret }) : null
    const server = http.createServer(async (req, res) => {
      if (mode === "webhook" && req.method === "POST" && req.url === "/telegram") {
        return telegramHandler(req, res)
      }
      const handled = await handleCinemaRequest(req, res, token)
      if (handled) return
      if (req.method === "GET" && req.url === "/") {
        res.writeHead(200, { "content-type": "text/plain; charset=utf-8" })
        return res.end(`@${me.username} is running`)
      }
      res.writeHead(404)
      res.end()
    })
    server.listen(port, () => console.log(`[server] listening on port ${port}`))

    if (mode === "webhook") {
      if (!webhookUrl.startsWith("https://")) {
        console.error("[bot] WEBHOOK_URL is missing or not https.")
        process.exit(1)
      }
      await bot.api.setWebhook(`${webhookUrl}/telegram`, { secret_token: secret })
      console.log(`[bot] webhook set to ${webhookUrl}/telegram`)
      return
    }

  await bot.api.deleteWebhook().catch(() => {})
  let wait = 20
  let waitingForOther = false
  for (;;) {
    const began = Date.now()
    let settled
    try {
      await bot.start({
        onStart: () => {
          if (!waitingForOther) {
            console.log("[bot] polling for updates")
            return
          }
          settled = setTimeout(() => {
            waitingForOther = false
            wait = 20
            console.log("[bot] the other copy has stopped; this instance is receiving updates")
          }, 45_000)
        },
      })
      return
    } catch (err) {
      clearTimeout(settled)
      const code = err?.error_code ?? err?.response?.error_code
      if (code === 401 || code === 404) {
        explain(err)
        process.exit(1)
      }
      if (Date.now() - began > 120_000) {
        wait = 20
        waitingForOther = false
      }
      if (code === 409) {
        if (!waitingForOther) {
          console.error("[bot] another copy is using this token; stop the other copy so this instance can receive updates.")
          waitingForOther = true
        }
      } else {
        console.error("[bot] polling stopped:", err?.message ?? err)
      }
      console.error(`[bot] retrying in ${wait} seconds`)
      await new Promise((resolve) => setTimeout(resolve, wait * 1000))
      wait = Math.min(wait * 2, 300)
    }
  }
}

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => {
    console.log(`[bot] ${signal}, stopping`)
    bot.stop().finally(() => process.exit(0))
  })
}

main()
