import { rmSync, writeFileSync } from 'node:fs'

const marker = new URL('../public/indexnow-deployment.txt', import.meta.url)
const { CF_PAGES, CF_PAGES_BRANCH, CF_PAGES_COMMIT_SHA } = process.env

// Prevent a reused checkout from carrying a stale production marker.
rmSync(marker, { force: true })
if (CF_PAGES === '1' && CF_PAGES_BRANCH === 'main') {
  if (!/^[0-9a-f]{40}$/.test(CF_PAGES_COMMIT_SHA ?? '')) {
    throw new Error('Invalid Cloudflare Pages commit SHA')
  }
  writeFileSync(marker, CF_PAGES_COMMIT_SHA + '\n')
}
