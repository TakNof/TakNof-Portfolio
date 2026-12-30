// Makes the light files the home page shows: a 960px WebP of every project
// picture and a short, silent 576p clip of every demo video. The originals are
// only read; project pages keep using them.
//
//   npm run previews            (needs ffmpeg on the PATH, or its path in FFMPEG)
//
// Existing previews are skipped unless the original is newer. A project without
// previews still works: the page falls back to the original file.
import { execFile } from 'node:child_process'
import { mkdir, readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const run = promisify(execFile)
const ffmpeg = process.env.FFMPEG || 'ffmpeg'
const publicDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public')

const CLIP_SECONDS = 12
const cover = (w, h) => `scale=iw*sar:ih,setsar=1,scale=${w}:${h}:force_original_aspect_ratio=increase:force_divisible_by=2:flags=lanczos`

async function durationOf(file) {
  // ffmpeg exits with an error when it has no output file, but still prints this.
  const { stderr } = await run(ffmpeg, ['-hide_banner', '-i', file]).catch((e) => e)
  const [, h, m, s] = stderr?.match(/Duration: (\d+):(\d+):([\d.]+)/) ?? []
  if (!s) throw new Error(`Could not read ${file}. Is ffmpeg installed?`)
  return h * 3600 + m * 60 + Number(s)
}

async function convert(folder, from, outFolder, to, args) {
  const out = path.join(publicDir, folder, outFolder)
  await mkdir(out, { recursive: true })
  for (const name of await readdir(path.join(publicDir, folder))) {
    if (!from.test(name)) continue
    const input = path.join(publicDir, folder, name)
    const output = path.join(out, name.replace(from, to))
    const [source, existing] = await Promise.all([stat(input), stat(output).catch(() => null)])
    if (existing && existing.mtimeMs > source.mtimeMs) continue
    await run(ffmpeg, ['-y', '-v', 'error', ...(await args(input)), output])
    const kb = (bytes) => `${Math.round(bytes / 1024)} KB`
    console.log(`${name}: ${kb(source.size)} -> ${kb((await stat(output)).size)}`)
  }
}

await convert('img', /\.(png|jpe?g)$/i, 'thumbs', '.webp', (input) => [
  '-i', input, '-vf', cover(960, 540), '-frames:v', '1', '-c:v', 'libwebp', '-quality', '82'
])

await convert('vid', /\.mp4$/i, 'clips', '.mp4', async (input) => {
  const duration = await durationOf(input)
  // Skip the opening of longer videos: it is usually a menu or a fade-in.
  const start = Math.max(0, Math.min(duration * 0.15, duration - CLIP_SECONDS))
  return [
    '-ss', start.toFixed(2), '-t', String(CLIP_SECONDS), '-i', input,
    '-vf', `${cover(1024, 576)},fps=30`, '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '26',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart'
  ]
})
