#!/usr/bin/env node
// Sincroniza el catálogo editorial documentado y genera los WOFF2 faltantes.
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'
import * as fontkit from 'fontkit'
import wawoff2 from 'wawoff2'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DATA = path.join(ROOT, 'data', 'fonts.json')
const CSV = path.join(ROOT, 'documentacion', 'AVAND-Type-catalogo.csv')
const FONTS = path.join(ROOT, 'public', 'fonts')
const GRID = [...`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789ÁÉÍÓÚÑÜáéíóúñü¿¡.,:;!?()\"'-–—/&@#%+*=$€`]
const strip = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
const slug = (s) => strip(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
const pascal = (s) => strip(s).split(/[^A-Za-z0-9]+/).filter(Boolean).map(w => w[0].toUpperCase()+w.slice(1).toLowerCase()).join('')
const open = (buf) => { const f = fontkit.create(buf); return f.fonts ? f.fonts[0] : f }
const csvRows = fs.readFileSync(CSV, 'utf8').replace(/^\uFEFF/, '').trim().split(/\r?\n/).slice(1)
const data = JSON.parse(fs.readFileSync(DATA, 'utf8'))
const now = new Date().getFullYear()
let added = 0

for (const line of csvRows) {
  const [name, filename, author, type] = line.split(',')
  if (data.some(f => f.file === `/fonts/${filename}`)) continue
  const originalPath = path.join(FONTS, filename)
  if (!fs.existsSync(originalPath)) throw new Error(`Falta el archivo original: ${originalPath}`)
  const buffer = fs.readFileSync(originalPath)
  const font = open(buffer)
  const codepoints = [...font.characterSet].filter(c => c > 32 && c !== 0xa0 && c < 0x2600).sort((a,b)=>a-b)
  const charset = String.fromCodePoint(...codepoints)
  const have = new Set(codepoints)
  const family = pascal(name)
  if (!family || data.some(f => f.family === family)) throw new Error(`Familia duplicada o inválida: ${family}`)
  const created = font.head?.created
  let year = now
  if (Array.isArray(created)) {
    const seconds = created[0] * 2 ** 32 + (created[1] >>> 0)
    const candidate = new Date(Date.UTC(1904,0,1) + seconds * 1000).getUTCFullYear()
    if (candidate >= 1990 && candidate <= now) year = candidate
  }
  const id = String(Math.max(0, ...data.map(f => Number(f.id))) + 1).padStart(3, '0')
  const webName = slug(path.basename(filename, path.extname(filename))) + '.woff2'
  data.push({
    id, name, family, file: `/fonts/${filename}`, web: `/fonts/web/${webName}`,
    type, year: String(year), authors: author && author !== 'Pendiente' ? [author] : [],
    note: '', glyphs: GRID.filter(ch => have.has(ch.codePointAt(0))).join(''), charset
  })
  added++
}

fs.writeFileSync(DATA, JSON.stringify(data, null, 2) + '\n')

let generated = 0
for (const item of data) {
  const originalPath = path.join(ROOT, 'public', item.file)
  const webPath = path.join(ROOT, 'public', item.web)
  if (!fs.existsSync(originalPath)) throw new Error(`Falta el original de ${item.name}: ${item.file}`)
  if (fs.existsSync(webPath)) continue
  const original = fs.readFileSync(originalPath)
  const converted = Buffer.from(await wawoff2.compress(original))
  const sourceFont = open(original), webFont = open(converted)
  const webChars = new Set(webFont.characterSet)
  const missing = [...sourceFont.characterSet].filter(char => !webChars.has(char))
  if (missing.length) throw new Error(`${item.name}: el WOFF2 perdió caracteres: ${missing.join(' ')}`)
  fs.mkdirSync(path.dirname(webPath), { recursive: true })
  fs.writeFileSync(webPath, converted)
  generated++
  console.log(`✓ ${item.name}: ${original.length} → ${converted.length} bytes`)
}
console.log(`Catálogo: ${added} fuentes nuevas; WOFF2 generados: ${generated}.`)
