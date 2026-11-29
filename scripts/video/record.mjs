// Gera o vídeo institucional a partir de scripts/video/scene.html.
//
//   npm run video            -> grava e gera os arquivos de web em src/assets/video/
//   npm run video -- --preview 9.5   -> só salva um PNG do instante 9.5 s (para conferir)
//
// Requisitos: Playwright + Chromium (já presentes no ambiente de dev) e ffmpeg com libvpx-vp9 e libx264.
// A cena é renderizada quadro a quadro (determinística), então o movimento sai liso
// independentemente da velocidade da máquina.

import { createRequire } from 'node:module'
import { spawn } from 'node:child_process'
import { readFileSync, mkdirSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { tmpdir } from 'node:os'
import * as content from '../../src/content/site.js'

// Playwright não é dependência do projeto: usa o instalado no ambiente (require resolve o global).
const { chromium } = createRequire(import.meta.url)('playwright')

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '../..')
const OUT = join(root, 'src/assets/video')
const DURATION = 20 // s — igual a T em scene.html
const FPS = 30
const args = process.argv.slice(2)
const previewAt = args.includes('--preview') ? Number(args[args.indexOf('--preview') + 1]) : null
const workDir = process.env.VIDEO_WORKDIR || join(tmpdir(), 'integradata-video')

// Ícones: mesma fonte do site (ui/Icon.vue)
function loadIcons() {
  const src = readFileSync(join(root, 'src/components/ui/Icon.vue'), 'utf8')
  const block = src.match(/const icons = (\{[\s\S]*?\n\})/)
  if (!block) throw new Error('Não encontrei o objeto de ícones em Icon.vue')
  return new Function(`return ${block[1]}`)()
}
const dataUrl = (file, mime) => `data:${mime};base64,${readFileSync(file).toString('base64')}`

function ffmpeg(argv, stdin = false) {
  const p = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...argv], { stdio: [stdin ? 'pipe' : 'ignore', 'inherit', 'inherit'] })
  const done = new Promise((res, rej) => p.on('close', (c) => (c === 0 ? res() : rej(new Error(`ffmpeg saiu com ${c}`)))))
  return { p, done }
}

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 })
await page.goto(pathToFileURL(join(here, 'scene.html')).href)
const font = pathToFileURL(join(root, 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')).href
await page.addStyleTag({ content: `@font-face{font-family:'Inter Variable';src:url('${font}') format('woff2');font-weight:100 900;}` })
await page.evaluate(
  (data) => window.init(data),
  {
    icons: loadIcons(),
    content: JSON.parse(JSON.stringify(content)),
    logo: dataUrl(join(root, 'src/assets/logo-integradata.jpg'), 'image/jpeg'),
    logoSm: dataUrl(join(root, 'src/assets/logo-integradata-sm.jpg'), 'image/jpeg'),
  },
)
await page.evaluate(() => document.fonts.ready)

if (previewAt !== null) {
  mkdirSync(workDir, { recursive: true })
  await page.evaluate((t) => window.render(t), previewAt)
  const file = join(workDir, `preview-${previewAt}.png`)
  await page.screenshot({ path: file })
  console.log(file)
  await browser.close()
  process.exit(0)
}

// 1) master 1080p (alta qualidade) a partir dos quadros
mkdirSync(workDir, { recursive: true })
const master = join(workDir, 'integradata-institucional-1080p.mp4')
const enc = ffmpeg(['-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', master], true)
const total = DURATION * FPS
for (let i = 0; i < total; i++) {
  await page.evaluate((t) => window.render(t), i / FPS)
  const buf = await page.screenshot({ type: 'jpeg', quality: 95 })
  if (!enc.p.stdin.write(buf)) await new Promise((r) => enc.p.stdin.once('drain', r))
  if (i % 60 === 0) process.stdout.write(`\rquadros ${i}/${total}`)
}
enc.p.stdin.end()
await enc.done
await browser.close()
console.log(`\nmaster: ${master}`)

// 2) versões leves para o site (720p, sem áudio)
mkdirSync(OUT, { recursive: true })
const webm = join(OUT, 'integradata-loop.webm')
const mp4 = join(OUT, 'integradata-loop.mp4')
const poster = join(OUT, 'integradata-loop-poster.webp')
const scale = ['-vf', 'scale=1280:720:flags=lanczos', '-an']
await ffmpeg(['-i', master, ...scale, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '34', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', webm]).done
await ffmpeg(['-i', master, ...scale, '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4]).done
await ffmpeg(['-ss', '9.5', '-i', master, '-frames:v', '1', '-vf', 'scale=1280:720:flags=lanczos', '-c:v', 'libwebp', '-quality', '72', poster]).done

for (const f of [webm, mp4, poster]) console.log(`${f.replace(root + '/', '')}  ${(statSync(f).size / 1024).toFixed(0)} kB`)
