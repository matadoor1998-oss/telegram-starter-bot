import { InlineKeyboard } from "grammy"

const PLAYERS = {
  2003972163: { name: "Мохаммад", other: 1692935684 },
  1692935684: { name: "Любовь", other: 2003972163 },
}
const COVER = "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=85"
const CINEMA_WEBAPP_URL = process.env.CINEMA_WEBAPP_URL || "https://lubov2003-bot.fadehost.app/cinema/"
const pendingRoom = new Set()
const pendingSearch = new Set()
const searchResults = new Map()

const films = {
  romance: [
    ["Романтическая классика", "Короткие встречи, письма и истории о любви."],
    ["The Shop Around the Corner (1940)", "Тёплая романтическая комедия о двух коллегах."],
    ["It Happened One Night (1934)", "Классическая история случайного путешествия вдвоём."],
  ],
  comedy: [
    ["The General (1926)", "Немая комедия с Бастером Китоном и невероятными трюками."],
    ["Sherlock Jr. (1924)", "Изобретательная комедия о киномеханике, который мечтает стать детективом."],
    ["His Girl Friday (1940)", "Быстрая остроумная комедия о журналистах."],
  ],
  detective: [
    ["The 39 Steps (1935)", "Классический шпионский детектив Альфреда Хичкока."],
    ["The Bat (1926)", "Старинная загадка в большом доме."],
    ["Sherlock Holmes (1922)", "Немая экранизация приключений знаменитого сыщика."],
  ],
  animation: [
    ["Gulliver's Travels (1939)", "Полнометражная анимационная сказка."],
    ["The Adventures of Prince Achmed (1926)", "Волшебная силуэтная анимация."],
    ["Steamboat Willie (1928)", "Короткая историческая анимационная работа."],
  ],
  classics: [
    ["The Kid (1921)", "Трогательная классика Чарли Чаплина."],
    ["The General (1926)", "Приключенческая немая комедия."],
    ["A Trip to the Moon (1902)", "Фантастическое путешествие Жоржа Мельеса."],
  ],
}
const genres = {
  romance: "💗 Романтика",
  comedy: "😂 Комедии",
  detective: "🕵️ Детективы",
  animation: "✨ Анимация",
  classics: "🎞️ Киноклассика",
}

const homeKeyboard = () => new InlineKeyboard()
  .webApp("🍿 Открыть кинотеатр внутри Telegram", CINEMA_WEBAPP_URL).row()
  .text("🔎 Найти фильм по названию", "cinema_find").row()
  .text("🍿 Совместный кинотеатр (ссылка)", "cinema_sync").row()
  .text("🎞️ Каталог фильмов", "cinema_catalog").row()
  .text("🎲 Выбрать фильм случайно", "cinema_random").row()
  .text("🏠 Главное меню", "home")

function catalogKeyboard() {
  const kb = new InlineKeyboard()
  for (const [key, label] of Object.entries(genres)) kb.text(label, "cinema_genre_" + key).row()
  kb.text("↩️ Назад в кино", "cinema_menu").text("🏠 Меню", "home")
  return kb
}

async function showFilm(ctx, genre, film) {
  const [title, description] = film
  const query = encodeURIComponent(title)
  const archive = "https://archive.org/search?query=" + query + "%20AND%20mediatype%3Amovies"
  const youtube = "https://www.youtube.com/results?search_query=" + encodeURIComponent(title + " full movie official")
  const kb = new InlineKeyboard()
    .url("🔎 Найти на Internet Archive", archive).row()
    .url("▶️ Найти официальную публикацию", youtube).row()
    .text("🎲 Другой фильм", "cinema_genre_" + genre).row()
    .text("🎞️ Все жанры", "cinema_catalog").text("🏠 Меню", "home")
  await ctx.replyWithPhoto(COVER, {
    caption: "🎬 " + title + "\n━━━━━━━━━━━━━━\n\n" + description +
      "\n\n🔎 Ссылки ведут к поиску фильма. Перед просмотром проверьте, что публикация легальна и доступна в вашей стране. Каталог не размещает и не хранит видеофайлы. ❤️",
    reply_markup: kb,
  })
  const other = PLAYERS[ctx.from.id]?.other
  if (other) await ctx.api.sendPhoto(other, COVER, {
    caption: "💌 Мохаммад/Любовь выбрал(а) фильм для вас двоих:\n\n🎬 " + title + "\n" + description +
      "\n\nОткройте поиск фильма и выберите легальную публикацию:\n" + archive,
  }).catch(() => {})
}

export function registerCinema(bot) {
  bot.callbackQuery("cinema_menu", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.replyWithPhoto(COVER, {
      caption: "🎬 КИНО ВДВОЁМ\n━━━━━━━━━━━━━━━━━━\n\nОткройте бесплатную кинотеку прямо в Telegram, найдите фильм или сериал и смотрите одновременно. Для вас двоих — общая комната просмотра.\n\n💗 Один фильм, два пледа и ваше время вместе.",
      reply_markup: homeKeyboard(),
    })
  })

  bot.callbackQuery("cinema_find", async (ctx) => {
    await ctx.answerCallbackQuery()
    pendingSearch.add(ctx.from.id)
    pendingRoom.delete(ctx.from.id)
    await ctx.reply("💗 Напишите название фильма или сериала. Я поищу бесплатную публикацию с открытой лицензией и подготовлю общую комнату для вас двоих.\n\nНапример: The Kid или Sherlock Holmes.\n\nЧтобы отменить поиск, откройте /menu.")
  })

  bot.callbackQuery("cinema_catalog", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.replyWithPhoto(COVER, {
      caption: "🎞️ НАША КИНОТЕКА\n━━━━━━━━━━━━━━━━━━\n\nВыберите настроение — я предложу фильм и ссылки для поиска легальной версии.",
      reply_markup: catalogKeyboard(),
    })
  })

  bot.callbackQuery(/^cinema_genre_(romance|comedy|detective|animation|classics)$/, async (ctx) => {
    await ctx.answerCallbackQuery()
    const genre = ctx.match[1]
    const kb = new InlineKeyboard()
    films[genre].forEach((film, index) => kb.text(film[0], "cinema_film_" + genre + "_" + index).row())
    kb.text("↩️ Жанры", "cinema_catalog").text("🏠 Меню", "home")
    await ctx.replyWithPhoto(COVER, {
      caption: genres[genre] + "\n━━━━━━━━━━━━━━\n\nВыберите фильм. Для каждого будут доступны ссылки на поиск легальной публикации.",
      reply_markup: kb,
    })
  })

  bot.callbackQuery(/^cinema_film_(romance|comedy|detective|animation|classics)_([0-9])$/, async (ctx) => {
    await ctx.answerCallbackQuery()
    const genre = ctx.match[1]
    const film = films[genre][Number(ctx.match[2])]
    if (film) await showFilm(ctx, genre, film)
  })

  bot.callbackQuery("cinema_random", async (ctx) => {
    await ctx.answerCallbackQuery()
    const keys = Object.keys(films)
    const genre = keys[Math.floor(Math.random() * keys.length)]
    const list = films[genre]
    await showFilm(ctx, genre, list[Math.floor(Math.random() * list.length)])
  })

  bot.callbackQuery(/^cinema_result_([0-7])$/, async (ctx) => {
    await ctx.answerCallbackQuery({ text: "Готовлю комнату…" })
    const item = searchResults.get(ctx.from.id)?.[Number(ctx.match[1])]
    if (!item) {
      await ctx.reply("Список результатов устарел. Запустите поиск ещё раз.")
      return
    }
    try {
      const metaResponse = await fetch("https://archive.org/metadata/" + encodeURIComponent(item.identifier), { signal: AbortSignal.timeout(12000) })
      if (!metaResponse.ok) throw new Error("Не удалось проверить видеофайл.")
      const metadata = await metaResponse.json()
      const license = String(metadata.metadata?.licenseurl || item.licenseurl || "")
      if (!/creativecommons\.org\/(licenses|publicdomain)\//i.test(license)) {
        throw new Error("У публикации не удалось подтвердить открытую лицензию.")
      }
      const video = (metadata.files || [])
        .filter((file) => /\.mp4$/i.test(file.name || "") && file.source !== "metadata" && file.private !== "true")
        .sort((a, b) => Number(b.size || 0) - Number(a.size || 0))[0]
      if (!video) throw new Error("У выбранной публикации нет подходящего MP4-файла.")
      const videoUrl = "https://archive.org/download/" + encodeURIComponent(item.identifier) + "/" + video.name.split("/").map(encodeURIComponent).join("/")
      const apiKey = (process.env.W2G_API_KEY || "").trim()
      let roomUrl
      if (apiKey) {
        const response = await fetch("https://api.w2g.tv/rooms/create.json", {
          method: "POST",
          headers: { "Accept": "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({ w2g_api_key: apiKey, share: videoUrl, bg_color: "#24152b", bg_opacity: "90" }),
          signal: AbortSignal.timeout(15000),
        })
        const data = await response.json().catch(() => ({}))
        if (!response.ok || !data.streamkey) throw new Error("Watch2Gether не смог создать комнату. Проверьте W2G_API_KEY в настройках хостинга.")
        roomUrl = "https://w2g.tv/rooms/" + encodeURIComponent(data.streamkey)
      } else {
        roomUrl = "https://w2g.tv/pages/share?url=" + encodeURIComponent(videoUrl)
      }
      const title = metadata.metadata?.title || item.title || item.identifier
      const text = "🍿 ВАША КОМНАТА ДЛЯ ДВОИХ\n━━━━━━━━━━━━━━━━━━\n\n🎬 " + title +
        (item.year ? " (" + item.year + ")" : "") +
        "\n\nЯ нашёл публикацию с открытой лицензией и подготовил ссылку. Откройте её оба, чтобы смотреть синхронно. Не пересылайте ссылку посторонним. ❤️" +
        (apiKey ? "" : "\n\nℹ️ Комната создаётся на Watch2Gether после открытия ссылки. Для автоматического создания комнаты добавьте W2G_API_KEY в переменные FadeHost.")
      const keyboard = new InlineKeyboard().url("▶️ Открыть общую комнату", roomUrl).row()
        .url("📄 Источник и лицензия", "https://archive.org/details/" + encodeURIComponent(item.identifier))
        .row().text("🔎 Найти другое кино", "cinema_find")
      await ctx.api.sendMessage(ctx.chat.id, text, { reply_markup: keyboard })
      const other = PLAYERS[ctx.from.id]?.other
      if (other) await ctx.api.sendMessage(other, "💌 " + PLAYERS[ctx.from.id].name + " нашёл(ла) кино для вас двоих!\n\n" + text, { reply_markup: keyboard }).catch(() => {})
      searchResults.delete(ctx.from.id)
    } catch (error) {
      await ctx.reply("Не удалось подготовить просмотр: " + (error.message || "ошибка") + "\n\nПопробуйте другой результат.")
    }
  })

  bot.callbackQuery("cinema_sync", async (ctx) => {
    await ctx.answerCallbackQuery()
    const kb = new InlineKeyboard()
      .url("🍿 Открыть Watch2Gether", "https://w2g.tv/").row()
      .text("🔗 Отправить ссылку на комнату", "cinema_share_room").row()
      .text("📖 Как это работает", "cinema_sync_help").row()
      .text("↩️ Назад", "cinema_menu")
    await ctx.replyWithPhoto(COVER, {
      caption: "🍿 НАШ СОВМЕСТНЫЙ КИНОТЕАТР\n━━━━━━━━━━━━━━━━━━\n\n1. Нажмите «Открыть Watch2Gether» и создайте комнату просмотра.\n2. Скопируйте ссылку на созданную комнату.\n3. Вернитесь сюда и нажмите «Отправить ссылку на комнату».\n4. Пришлите ссылку боту — я отправлю её второму участнику.\n\nВ комнате вы сможете вместе управлять воспроизведением, если выбранный источник поддерживает синхронизацию. ❤️",
      reply_markup: kb,
    })
  })

  bot.callbackQuery("cinema_sync_help", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply("💗 Синхронизация происходит на сайте Watch2Gether, а не внутри Telegram. Создатель комнаты выбирает поддерживаемый источник и отправляет общую ссылку. У каждого участника должно быть собственное законное право доступа к выбранному видео. Некоторые сайты и ролики могут быть недоступны в отдельных странах.")
  })

  bot.callbackQuery("cinema_share_room", async (ctx) => {
    await ctx.answerCallbackQuery()
    pendingRoom.add(ctx.from.id)
    await ctx.reply("🔗 Пришлите сюда ссылку на вашу комнату Watch2Gether (адрес должен начинаться с https://w2g.tv/). Я перешлю её второму участнику. ❤️")
  })

  bot.on("message:text", async (ctx, next) => {
    if (pendingSearch.has(ctx.from.id)) {
      pendingSearch.delete(ctx.from.id)
      const title = ctx.message.text.trim().slice(0, 100)
      if (title.length < 2) {
        await ctx.reply("Напишите название чуть подробнее.")
        return
      }
      await ctx.reply("🔎 Ищу «" + title + "» среди бесплатных публикаций с открытой лицензией…")
      try {
        const query = new URL("https://archive.org/advancedsearch.php")
        const cleanTitle = title.replace(/[+!(){}\\[\\]^"~*?:\\\\]/g, " ").replace(/"/g, "")
        query.searchParams.set("q", 'mediatype:movies AND licenseurl:* AND title:("' + cleanTitle + '")')
        for (const field of ["identifier", "title", "year", "licenseurl"]) query.searchParams.append("fl[]", field)
        query.searchParams.set("rows", "8")
        query.searchParams.set("output", "json")
        const response = await fetch(query, { signal: AbortSignal.timeout(12000) })
        if (!response.ok) throw new Error("Сервис поиска временно недоступен.")
        const data = await response.json()
        const results = (data.response?.docs || []).filter((item) =>
          /creativecommons\.org\/(licenses|publicdomain)\//i.test(item.licenseurl || ""),
        )
        if (!results.length) {
          await ctx.reply("😔 Не нашёл совпадения с подтверждённой открытой лицензией. Попробуйте оригинальное название на английском или другое написание. Я не буду отправлять сомнительные пиратские ссылки.")
          return
        }
        searchResults.set(ctx.from.id, results)
        const kb = new InlineKeyboard()
        results.slice(0, 8).forEach((item, index) => kb.text(
          (item.title || item.identifier).slice(0, 55) + (item.year ? " (" + item.year + ")" : ""),
          "cinema_result_" + index,
        ).row())
        kb.text("↩️ Отмена", "cinema_menu")
        await ctx.reply("💗 Нашёл варианты. Выберите подходящий — я подготовлю ссылку и приглашу второго участника:", { reply_markup: kb })
      } catch (error) {
        await ctx.reply("Не получилось выполнить поиск: " + (error.message || "ошибка сервиса") + ". Попробуйте позже.")
      }
      return
    }
    if (!pendingRoom.has(ctx.from.id)) return next()
    const raw = ctx.message.text.trim()
    let url
    try { url = new URL(raw) } catch { url = null }
    if (!url || url.protocol !== "https:" || !/(^|\.)w2g\.tv$/i.test(url.hostname)) {
      await ctx.reply("Пожалуйста, отправьте полную ссылку комнаты с домена https://w2g.tv/. Если передумали, откройте меню кино.")
      return
    }
    pendingRoom.delete(ctx.from.id)
    const player = PLAYERS[ctx.from.id]
    if (!player) return next()
    await ctx.reply("💌 Ссылка отправлена! Приятного просмотра вдвоём. 🍿")
    await ctx.api.sendMessage(player.other,
      "🍿 ТЕБЯ ПРИГЛАСИЛИ В НАШ КИНОТЕАТР\n\n" + player.name + " отправил(а) ссылку на общую комнату:\n" + url.toString() +
      "\n\nОткройте ссылку на обоих устройствах и выберите видео с легальным доступом. ❤️",
      { reply_markup: new InlineKeyboard().url("🍿 Войти в комнату", url.toString()).row().text("🎬 Кино в боте", "cinema_menu") },
    )
  })
}
