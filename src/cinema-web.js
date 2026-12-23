import { createHmac, timingSafeEqual } from "node:crypto"
import { readFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import path from "node:path"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../public")
const ALLOWED = new Set([2003972163, 1692935684])
const room = { identifier: null, title: "", position: 0, playing: false, updatedAt: Date.now(), by: null }

function send(res, status, data, type = "application/json; charset=utf-8") {
  res.writeHead(status, { "content-type": type, "cache-control": "no-store", "access-control-allow-origin": "null" })
  res.end(type.startsWith("application/json") ? JSON.stringify(data) : data)
}

function authenticate(req, token) {
  if (!token) return null
  const raw = req.headers["x-telegram-init-data"]
  if (typeof raw !== "string" || raw.length > 4096) return null
  const params = new URLSearchParams(raw)
  const hash = params.get("hash")
  if (!hash || !/^[a-f0-9]{64}$/i.test(hash)) return null
  params.delete("hash")
  const check = [...params.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${k}=${v}`).join("\n")
  const secret = createHmac("sha256", "WebAppData").update(token).digest()
  const expected = createHmac("sha256", secret).update(check).digest()
  const supplied = Buffer.from(hash, "hex")
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) return null
  const authDate = Number(params.get("auth_date"))
  if (!Number.isFinite(authDate) || Date.now() / 1000 - authDate > 86400 || authDate > Date.now() / 1000 + 60) return null
  try {
    const user = JSON.parse(params.get("user") || "{}")
    return ALLOWED.has(Number(user.id)) ? Number(user.id) : null
  } catch { return null }
}

async function jsonBody(req) {
  let raw = ""
  for await (const chunk of req) {
    raw += chunk
    if (raw.length > 8192) throw new Error("Request too large")
  }
  return JSON.parse(raw || "{}")
}

async function archiveSearch(search, page) {
  const safe = search.replace(/[+!(){}\[\]^"~*?:\\]/g, " ").trim().slice(0, 100)
  let query = "mediatype:movies AND licenseurl:*"
  if (safe) query += ` AND title:(${safe.split(/\s+/).filter(Boolean).map((w) => `"${w}"`).join(" AND ")})`
  const url = new URL("https://archive.org/advancedsearch.php")
  url.searchParams.set("q", query)
  url.searchParams.set("fl[]", "identifier,title,year,description,licenseurl,subject")
  url.searchParams.set("rows", "24")
  url.searchParams.set("page", String(Math.max(1, Math.min(100, page))))
  url.searchParams.set("sort[]", "downloads desc")
  url.searchParams.set("output", "json")
  const response = await fetch(url, { signal: AbortSignal.timeout(12000), headers: { "user-agent": "DuoCinema/1.0" } })
  if (!response.ok) throw new Error("Archive search unavailable")
  const data = await response.json()
  return {
    total: data.response?.numFound || 0,
    page: Number(data.response?.start || 0) / 24 + 1,
    items: (data.response?.docs || []).map((item) => ({
      id: item.identifier,
      title: item.title || item.identifier,
      year: item.year || "",
      description: String(item.description || "").replace(/<[^>]*>/g, "").slice(0, 280),
      license: item.licenseurl || "",
      image: `https://archive.org/services/img/${encodeURIComponent(item.identifier)}`,
    })),
  }
}

async function archiveItem(id) {
  if (!/^[a-zA-Z0-9_-]{1,100}$/.test(id)) throw new Error("Invalid archive identifier")
  const response = await fetch(`https://archive.org/metadata/${encodeURIComponent(id)}`, { signal: AbortSignal.timeout(12000) })
  if (!response.ok) throw new Error("Video details unavailable")
  const data = await response.json()
  const license = String(data.metadata?.licenseurl || "")
  const rights = String(data.metadata?.rights || "")
  const approved = /creativecommons\.org\/(licenses|publicdomain)\//i.test(license) || /public domain/i.test(rights)
  if (!approved) throw new Error("Для этого материала не найдено подтверждение свободной лицензии.")
  const files = (data.files || []).filter((f) => /\.mp4$/i.test(f.name || "") && f.source !== "metadata" && f.private !== "true")
  if (!files.length) throw new Error("В этой записи нет подходящего MP4-файла для встроенного плеера.")
  files.sort((a, b) => Number(b.size || 0) - Number(a.size || 0))
  const file = files[0]
  return {
    id,
    title: data.metadata?.title || id,
    year: data.metadata?.year || "",
    description: String(data.metadata?.description || "").replace(/<[^>]*>/g, "").slice(0, 500),
    license,
    source: `https://archive.org/download/${encodeURIComponent(id)}/${file.name.split("/").map(encodeURIComponent).join("/")}`,
  }
}

export async function handleCinemaRequest(req, res, botToken) {
  const url = new URL(req.url, "http://localhost")
  if (url.pathname === "/cinema" || url.pathname === "/cinema/") {
    try {
      const html = await readFile(path.join(ROOT, "cinema.html"), "utf8")
      return send(res, 200, html, "text/html; charset=utf-8")
    } catch { return send(res, 404, "Not found", "text/plain; charset=utf-8") }
  }
  if (!url.pathname.startsWith("/api/cinema/")) return false
  const userId = authenticate(req, botToken)
  if (!userId) {
    send(res, 401, { error: "Откройте кинотеатр через приватного Telegram-бота." })
    return true
  }
  try {
    if (req.method === "GET" && url.pathname === "/api/cinema/search") {
      const result = await archiveSearch(url.searchParams.get("q") || "", Number(url.searchParams.get("page") || 1))
      send(res, 200, result)
      return true
    }
    if (req.method === "GET" && url.pathname.startsWith("/api/cinema/item/")) {
      const item = await archiveItem(decodeURIComponent(url.pathname.split("/").pop()))
      send(res, 200, item)
      return true
    }
    if (url.pathname === "/api/cinema/room" && req.method === "GET") {
      send(res, 200, room)
      return true
    }
    if (url.pathname === "/api/cinema/room" && req.method === "POST") {
      const body = await jsonBody(req)
      if (body.action === "load") {
        const item = await archiveItem(String(body.identifier || ""))
        room.identifier = item.id
        room.title = item.title
        room.position = 0
        room.playing = false
      } else if (body.action === "play" || body.action === "pause") {
        if (room.identifier) {
          room.position = Math.max(0, Math.min(86400, Number(body.position) || 0))
          room.playing = body.action === "play"
        }
      } else if (body.action === "seek") {
        room.position = Math.max(0, Math.min(86400, Number(body.position) || 0))
      } else {
        send(res, 400, { error: "Unknown room action" })
        return true
      }
      room.updatedAt = Date.now()
      room.by = userId
      send(res, 200, room)
      return true
    }
    send(res, 404, { error: "Not found" })
  } catch (error) {
    send(res, 502, { error: error?.message || "Не удалось получить данные кинотеки." })
  }
  return true
}
