/**
 * Zero-env-var IndexNow submission script for oghenekparobo.lesous.ng.
 * Verifies the live ownership key file first, then notifies api.indexnow.org.
 */

const HOST = 'oghenekparobo.lesous.ng'
const KEY = '8f3c9a4e1b7d4206a5c8e2f9104b6d3a'
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`
const URL_LIST = [
  `https://${HOST}/`,
  `https://${HOST}/llms.txt`,
  `https://${HOST}/llms-full.txt`,
  `https://${HOST}/sitemap.xml`,
]

async function main() {
  console.log(`Checking IndexNow key file at ${KEY_LOCATION}...`)
  let keyRes
  try {
    keyRes = await fetch(KEY_LOCATION, {
      headers: { 'User-Agent': 'OghenekparoboIndexNow/1.0' },
    })
  } catch (err) {
    console.warn(`Could not reach ${KEY_LOCATION}: ${err.message}`)
    console.warn('Deploy the site first, then re-run: npm run indexnow')
    process.exit(0)
  }

  if (!keyRes.ok) {
    console.warn(`Key file returned HTTP ${keyRes.status}. Wait for deployment to finish, then re-run: npm run indexnow`)
    process.exit(0)
  }

  const liveKey = (await keyRes.text()).trim()
  if (liveKey !== KEY) {
    console.error(`Key mismatch: expected "${KEY}", got "${liveKey}".`)
    process.exit(1)
  }

  console.log(`Key verified. Submitting ${URL_LIST.length} URLs to IndexNow...`)
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: URL_LIST,
    }),
  })

  const body = await res.text()
  if (res.status === 200 || res.status === 202) {
    console.log(`IndexNow accepted submission (HTTP ${res.status}).`)
  } else {
    console.error(`IndexNow returned HTTP ${res.status}: ${body}`)
    process.exit(1)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
