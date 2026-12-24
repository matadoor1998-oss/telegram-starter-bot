import { InlineKeyboard } from "grammy"

const PLAYERS = {
  2003972163: { name: "Мохаммад", other: 1692935684 },
  1692935684: { name: "Любовь", other: 2003972163 },
}
const COVER = "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=85"
const pendingSearch = new Set()
const pendingVideo = new Set()
const pendingRoom = new Set()

const homeButton = () => new InlineKeyboard().text("🏠 Главное меню", "home")
function cinemaUrl() {
  const configured = (process.env.CINEMA_WEBAPP_URL || process.env.WEBHOOK_URL || "").trim().replace(/\/+$/, "")
  if (!configured.startsWith("https://")) return ""
  return configured.endsWith("/cinema") ? configured : `${configured}/cinema`
}
const cinemaMenu = () => {
  const keyboard = new InlineKeyboard()
  const url = cinemaUrl()
  keyboard.text("🔎 Поиск фильма или сериала", "cinema_find").row()
  keyboard.text("🔗 Ссылка на комнату", "cinema_share_room").row()
  keyboard.text("▶️ Создать комнату по ссылке на видео", "cinema_add_video").row()
  if (url) keyboard.webApp("🍿 Открыть наш сайт-кинотеатр", url).row()
  return keyboard.text("🏠 Главное меню", "home")
}

function searchLinks(title) {
  const q = encodeURIComponent(title)
  return new InlineKeyboard()
    .url("🍿 Где посмотреть легально", "https://www.justwatch.com/jo/search?q=" + q).row()
    .url("▶️ YouTube", "https://www.youtube.com/results?search_query=" + encodeURIComponent(title + " official")).row()
    .url("🎞️ Internet Archive", "https://archive.org/search?query=" + encodeURIComponent(title + " AND mediatype:movies")).row()
    .url("🌐 Другие источники", "https://www.google.com/search?q=" + encodeURIComponent(title + " watch official streaming")).row()
    .text("➕ Добавить ссылку на видео", "cinema_add_video").row()
    .text("🔎 Искать другое", "cinema_find").row()
    .text("🏠 Главное меню", "home")
}

async function createWatchRoom(videoUrl) {
  const apiKey = (process.env.W2G_API_KEY || "").trim()
  if (apiKey) {
    const response = await fetch("https://api.w2g.tv/rooms/create.json", {
      method: "POST",
      headers: { "Accept": "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ w2g_api_key: apiKey, share: videoUrl, bg_color: "#24152b", bg_opacity: "90" }),
      signal: AbortSignal.timeout(15000),
    })
    const data = await response.json().catch(() => ({}))
    if (response.ok && data.streamkey) {
      return { url: "https://w2g.tv/rooms/" + encodeURIComponent(data.streamkey), automatic: true }
    }
  }
  return { url: "https://w2g.tv/pages/share?url=" + encodeURIComponent(videoUrl), automatic: false }
}

async function sendRoomToBoth(ctx, roomUrl, title = "") {
  const label = title ? "🎬 " + title + "\n\n" : ""
  const message = "🍿 ВАША КОМНАТА ДЛЯ ДВОИХ\n━━━━━━━━━━━━━━━━━━\n\n" + label +
    "Откройте комнату на обоих устройствах. Внутри выберите один и тот же поддерживаемый источник и запускайте просмотр вместе. ❤️\n\n🔒 Комната доступна всем, у кого есть ссылка — не пересылайте её посторонним."
  const keyboard = new InlineKeyboard().url("▶️ Открыть нашу комнату", roomUrl).row()
    .text("🎬 Найти ещё фильм", "cinema_find").row()
    .text("🏠 Главное меню", "home")
  await ctx.api.sendMessage(ctx.chat.id, message, { reply_markup: keyboard })
  const other = PLAYERS[ctx.from.id]?.other
  if (other) {
    await ctx.api.sendMessage(other, "💌 " + (PLAYERS[ctx.from.id].name) + " приглашает тебя смотреть вместе!\n\n" + message, { reply_markup: keyboard }).catch(() => {})
  }
}

export function registerCinema(bot) {
  const openCinemaMenu = async (ctx) => {
    console.log("[cinema] menu requested", {
      userId: ctx.from?.id,
      updateType: ctx.callbackQuery ? "callback" : "message",
    })
    if (ctx.callbackQuery) {
      await ctx.answerCallbackQuery().catch((error) => {
        console.error("[cinema] callback acknowledgement failed:", error?.message || error)
      })
    }
    const url = cinemaUrl()
    const message = "🎬 КИНО ВДВОЁМ\n━━━━━━━━━━━━━━━━━━\n\n" +
      (url
        ? "🍿 Ссылка на наш кинотеатр:\n" + url + "\n\nНажмите на ссылку выше, чтобы открыть его самостоятельно.\n\n"
        : "Ссылка на кинотеатр пока не настроена в адресе приложения FadeHost.\n\n") +
      "Выберите фильм из доступной коллекции. Управление воспроизведением синхронизируется на двух устройствах. ❤️"
    try {
      if (!ctx.chat?.id) throw new Error("Cinema menu has no chat context")
      await ctx.api.sendMessage(ctx.chat.id, message, { reply_markup: cinemaMenu() })
      console.log("[cinema] menu sent to", ctx.chat.id)
    } catch (error) {
      console.error("[cinema] could not send menu:", error?.description || error?.message || error)
      throw error
    }
  }

  // Новый callback исключает конфликт со старыми сообщениями и кнопками.
  bot.callbackQuery("couple_cinema_v2", openCinemaMenu)
  bot.command("cinema", openCinemaMenu)
  bot.command("watch", openCinemaMenu)

  bot.callbackQuery("cinema_find", async (ctx) => {
    await ctx.answerCallbackQuery()
    pendingSearch.add(ctx.from.id)
    pendingVideo.delete(ctx.from.id)
    pendingRoom.delete(ctx.from.id)
    await ctx.reply("💗 Напишите любое название фильма или сериала — на русском или английском. Я покажу несколько мест, где его можно найти.\n\n🏠 Чтобы выйти, нажмите «Главное меню».", { reply_markup: homeButton() })
  })

  bot.callbackQuery("cinema_add_video", async (ctx) => {
    await ctx.answerCallbackQuery()
    pendingSearch.delete(ctx.from.id)
    pendingRoom.delete(ctx.from.id)
    pendingVideo.add(ctx.from.id)
    await ctx.reply("▶️ Пришлите прямую ссылку на видео или страницу ролика (например, YouTube). Я создам общую комнату и отправлю приглашение второму участнику.\n\nИспользуйте источник, к которому у вас обоих есть законный доступ.", { reply_markup: homeButton() })
  })

  bot.callbackQuery("cinema_share_room", async (ctx) => {
    await ctx.answerCallbackQuery()
    pendingSearch.delete(ctx.from.id)
    pendingVideo.delete(ctx.from.id)
    pendingRoom.add(ctx.from.id)
    await ctx.reply("🔗 Пришлите ссылку на уже созданную комнату Watch2Gether (https://w2g.tv/...). Я перешлю приглашение второму участнику.", { reply_markup: homeButton() })
  })

  bot.on("message:text", async (ctx, next) => {
    const userId = ctx.from.id
    const raw = ctx.message.text.trim()

    if (pendingSearch.has(userId)) {
      pendingSearch.delete(userId)
      const title = raw.slice(0, 120)
      if (title.length < 2) {
        await ctx.reply("Напишите название чуть подробнее.", { reply_markup: cinemaMenu() })
        return
      }
      await ctx.reply("🔎 Варианты поиска для «" + title + "». Наличие зависит от страны и подписки. Выберите источник, а когда найдёте видео — вернитесь и нажмите «Добавить ссылку на видео».", {
        reply_markup: searchLinks(title),
      })
      return
    }

    if (pendingVideo.has(userId)) {
      let videoUrl
      try { videoUrl = new URL(raw) } catch { videoUrl = null }
      if (!videoUrl || videoUrl.protocol !== "https:" || !videoUrl.hostname.includes(".")) {
        await ctx.reply("Не получилось распознать ссылку. Пришлите полный адрес, начинающийся с https://, или нажмите «Главное меню».", { reply_markup: homeButton() })
        return
      }
      pendingVideo.delete(userId)
      await ctx.reply("🍿 Готовлю общую комнату…", { reply_markup: homeButton() })
      try {
        const room = await createWatchRoom(videoUrl.toString())
        await sendRoomToBoth(ctx, room.url)
        if (!room.automatic) {
          await ctx.reply("ℹ️ Автоматическое создание комнаты недоступно без W2G_API_KEY. Откройте ссылку выше — Watch2Gether предложит завершить создание комнаты.", { reply_markup: homeButton() })
        }
      } catch (error) {
        pendingVideo.add(userId)
        await ctx.reply("Не удалось создать комнату: " + (error.message || "ошибка сервиса") + ". Попробуйте ещё раз или отправьте другую ссылку.", { reply_markup: homeButton() })
      }
      return
    }

    if (pendingRoom.has(userId)) {
      let url
      try { url = new URL(raw) } catch { url = null }
      if (!url || url.protocol !== "https:" || !/(^|\.)w2g\.tv$/i.test(url.hostname)) {
        await ctx.reply("Нужна полная ссылка комнаты с домена https://w2g.tv/. Попробуйте ещё раз.", { reply_markup: homeButton() })
        return
      }
      pendingRoom.delete(userId)
      const player = PLAYERS[userId]
      await ctx.reply("💌 Отправляю приглашение…", { reply_markup: homeButton() })
      if (player) {
        const keyboard = new InlineKeyboard().url("🍿 Войти в нашу комнату", url.toString()).row()
          .text("🎬 Кино в боте", "cinema_menu").row().text("🏠 Главное меню", "home")
        await ctx.api.sendMessage(player.other,
          "🍿 ТЕБЯ ПРИГЛАСИЛИ В НАШ КИНОТЕАТР\n\n" + player.name + " отправил(а) ссылку на общую комнату. Откройте её на обоих устройствах. ❤️",
          { reply_markup: keyboard },
        ).catch(() => {})
      }
      return
    }

    return next()
  })
}
