import { readFileSync, readdirSync } from 'fs'
import { join } from 'path'

const dirId = 'src/locales/id'
const dirEn = 'src/locales/en'
const files = readdirSync(dirId).filter((f) => f.endsWith('.json'))

function keys(obj, prefix = '') {
  const out = []
  for (const [k, v] of Object.entries(obj)) {
    const p = prefix ? `${prefix}.${k}` : k
    if (Array.isArray(v)) {
      out.push(`${p}[]${v.length}`)
    } else if (v && typeof v === 'object') {
      out.push(...keys(v, p))
    } else {
      out.push(p)
    }
  }
  return out.sort()
}

let fail = false
for (const f of files) {
  const id = JSON.parse(fs.readFileSync(join(dirId, f), 'utf8'))
  const en = JSON.parse(fs.readFileSync(join(dirEn, f), 'utf8'))
  const kId = keys(id)
  const kEn = keys(en)
  const missingInEn = kId.filter((k) => !kEn.includes(k))
  const missingInId = kEn.filter((k) => !kId.includes(k))
  if (missingInEn.length || missingInId.length) {
    fail = true
    console.log(`[MISMATCH] ${f}`)
    console.log('  only in id:', missingInEn.join(', '))
    console.log('  only in en:', missingInId.join(', '))
  } else {
    console.log(`[OK] ${f}`)
  }
}
console.log(fail ? 'RESULT: FAIL' : 'RESULT: PASS (all keys match)')