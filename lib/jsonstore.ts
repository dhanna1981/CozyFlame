import fs from 'fs'
import path from 'path'

const DATA_DIR = path.join(process.cwd(), 'data')

export async function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR)
}

export async function readJSON(filename: string) {
  await ensureDataDir()
  const p = path.join(DATA_DIR, filename)
  if (!fs.existsSync(p)) return []
  const raw = await fs.promises.readFile(p, 'utf-8')
  try {
    return JSON.parse(raw)
  } catch (e) {
    return []
  }
}

export async function writeJSON(filename: string, data: any) {
  await ensureDataDir()
  const p = path.join(DATA_DIR, filename)
  await fs.promises.writeFile(p, JSON.stringify(data, null, 2), 'utf-8')
}
