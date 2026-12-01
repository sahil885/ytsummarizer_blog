// Submit changed blog URLs to IndexNow (Bing, Yandex, Seznam, Naver...).
//
//   node scripts/indexnow.mjs <baseSha> <headSha>   changed posts between two commits
//   node scripts/indexnow.mjs --all                 every indexable post (one-off / sitewide changes)
//   add --dry-run to print the URLs without submitting
//
// Run automatically by .github/workflows/indexnow.yml on every push to master.
// A post counts as "changed" when its block in post-content-overrides.ts, the
// inline posts/faqs in app/blog/[slug]/page.tsx, or its posts-list.ts entry changed.
import { execSync } from 'node:child_process'

const HOST = 'blog.ytsummarizer.app'
const KEY = 'cd1979464af6c99de95d35d487034ba8'
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`
const BLOCK_FILES = ['app/lib/post-content-overrides.ts', 'app/blog/[slug]/page.tsx']
const LIST_FILE = 'app/lib/posts-list.ts'

const args = process.argv.slice(2)
const DRY = args.includes('--dry-run')
const ALL = args.includes('--all')
const [BASE, HEAD = 'HEAD'] = args.filter((a) => !a.startsWith('--'))

const show = (rev, file) => {
  try { return execSync(`git show ${rev}:"${file}"`, { maxBuffer: 1e9 }).toString() } catch { return '' }
}

// slug -> text of every top-level block keyed by that slug (postOverrides, faqOverrides, inline posts)
function slugBlocks(src) {
  const out = {}
  let cur = null, buf = [], closer = null
  for (const line of src.split('\n')) {
    if (!cur) {
      const m = line.match(/^  '([a-z0-9-]+)': ([{[])/)
      if (!m) continue
      cur = m[1]; closer = m[2] === '{' ? '  },' : '  ],'; buf = [line]
      if (/[}\]],\s*$/.test(line) && line.trim().length > 4) { out[cur] = (out[cur] || '') + line; cur = null }
      continue
    }
    buf.push(line)
    if (line.trimEnd() === closer) { out[cur] = (out[cur] || '') + buf.join('\n'); cur = null }
  }
  return out
}

function listEntries(src) {
  const out = {}
  for (const m of src.matchAll(/slug: '([a-z0-9-]+)'([\s\S]*?)\}/g)) out[m[1]] = m[0]
  return out
}

function excluded(listSrc) {
  const set = new Set()
  for (const name of ['PRUNED_SLUGS', 'NOINDEX_SLUGS']) {
    const m = listSrc.match(new RegExp(name + "\\s*=\\s*new Set<string>\\(\\[([\\s\\S]*?)\\]\\)"))
    if (m) for (const s of m[1].matchAll(/'([a-z0-9-]+)'/g)) set.add(s[1])
  }
  return set
}

function fingerprints(rev) {
  const fp = {}
  for (const f of BLOCK_FILES) for (const [s, t] of Object.entries(slugBlocks(show(rev, f)))) fp[s] = (fp[s] || '') + t
  for (const [s, t] of Object.entries(listEntries(show(rev, LIST_FILE)))) fp[s] = (fp[s] || '') + t
  return fp
}

const headList = show(HEAD, LIST_FILE)
const skip = excluded(headList)
const head = fingerprints(HEAD)
let slugs
if (ALL) {
  slugs = Object.keys(listEntries(headList))
} else {
  if (!BASE) { console.error('Need <baseSha> <headSha> or --all'); process.exit(1) }
  const base = fingerprints(BASE)
  slugs = Object.keys(head).filter((s) => head[s] !== base[s])
}
slugs = [...new Set(slugs)].filter((s) => !skip.has(s) && head[s])
if (!slugs.length) { console.log('No post changes — nothing to submit.'); process.exit(0) }

const urls = [`https://${HOST}/`, `https://${HOST}/blog`, ...slugs.map((s) => `https://${HOST}/blog/${s}`)]
console.log(`${urls.length} URL(s):\n` + urls.join('\n'))
if (DRY) process.exit(0)

// Wait for Vercel to finish deploying: new posts must return 200 before Bing is told about them.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const probe = urls[urls.length - 1]
const deadline = Date.now() + 12 * 60 * 1000
await sleep(90 * 1000)
while (Date.now() < deadline) {
  try { if ((await fetch(probe, { method: 'HEAD', cache: 'no-store' })).status === 200) break } catch {}
  await sleep(30 * 1000)
}
await sleep(30 * 1000)

// IndexNow verifies the key file asynchronously the first time a key is used and
// answers 403 SiteVerificationNotCompleted until it has. Retry rather than fail.
async function submit(batch) {
  for (let attempt = 1; attempt <= 8; attempt++) {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: batch }),
    })
    const body = res.status >= 400 ? await res.text() : ''
    console.log(`IndexNow responded ${res.status} ${res.statusText} (attempt ${attempt})`)
    if (res.status < 400) return
    if (res.status === 403 && body.includes('SiteVerificationNotCompleted') && attempt < 8) {
      console.log('Key verification still pending; retrying in 2 minutes.')
      await sleep(120 * 1000)
      continue
    }
    console.error(body)
    process.exit(1)
  }
}

for (let i = 0; i < urls.length; i += 10000) await submit(urls.slice(i, i + 10000))
