import { mkdir, readFile, rename, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"

const dataFile = process.env.BOT_DATA_FILE || join(process.env.DATA_DIR || ".", "data", "bot-state.json")

const emptyState = () => ({
  version: 1,
  fights: 0,
  hurts: 0,
  reconciliations: 0,
  events: [],
  questLevel: 0,
  games: {},
})

async function readState() {
  try {
    const parsed = JSON.parse(await readFile(dataFile, "utf8"))
    return { ...emptyState(), ...parsed, events: Array.isArray(parsed.events) ? parsed.events : [], questLevel: Number.isInteger(parsed.questLevel) ? parsed.questLevel : 0, games: parsed.games && typeof parsed.games === "object" ? parsed.games : {} }
  } catch (error) {
    if (error.code !== "ENOENT") console.error("[store] could not read state:", error.message)
    return emptyState()
  }
}

async function writeState(state) {
  await mkdir(dirname(dataFile), { recursive: true })
  const temporary = `${dataFile}.tmp`
  await writeFile(temporary, JSON.stringify(state, null, 2), "utf8")
  await rename(temporary, dataFile)
}

export async function getState() {
  return readState()
}

export async function addEvent(type, label) {
  const state = await readState()
  if (type === "fight") state.fights += 1
  if (type === "hurt") state.hurts += 1
  if (type === "reconciliation") state.reconciliations += 1
  state.events.push({ type, label, at: new Date().toISOString() })
  state.events = state.events.slice(-100)
  await writeState(state)
  return state
}


export async function addQuestProgress() {
  const state = await readState()
  state.questLevel = Math.min((state.questLevel || 0) + 1, 7)
  state.events.push({ type: "quest", label: `Пройден уровень квеста: ${state.questLevel}/7`, at: new Date().toISOString() })
  state.events = state.events.slice(-100)
  await writeState(state)
  return state
}


let gameWriteQueue = Promise.resolve()

export async function getGameState() {
  const state = await readState()
  return state.games || {}
}

export async function setGameState(games) {
  const task = gameWriteQueue.then(async () => {
    const state = await readState()
    state.games = games && typeof games === "object" ? games : {}
    await writeState(state)
    return state.games
  })
  gameWriteQueue = task.catch((error) => {
    console.error("[store] could not persist game state:", error.message)
  })
  return task
}
