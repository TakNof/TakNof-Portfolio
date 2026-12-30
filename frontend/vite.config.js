import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import en from './src/locales/en.js'
import es from './src/locales/es.js'

// GitHub Pages only serves files that exist. This adds a home page per language
// (/en/index.html, /es/index.html) and 404.html, which Pages shows for every other
// address, such as /es/project/1; the app then opens the right page from the address.
const pagesForGitHub = {
  name: 'pages-for-github',
  apply: 'build',
  async writeBundle({ dir }) {
    const html = await readFile(path.join(dir, 'index.html'), 'utf8')
    await writeFile(path.join(dir, '404.html'), html)
    for (const [code, texts] of Object.entries({ en, es })) {
      await mkdir(path.join(dir, code), { recursive: true })
      await writeFile(
        path.join(dir, code, 'index.html'),
        html.replace('<html lang="en">', `<html lang="${code}">`).replace(en.meta.description, texts.meta.description)
      )
    }
  }
}

export default defineConfig({
  plugins: [vue(), pagesForGitHub],
  base: '/TakNof-Portfolio/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use "@/styles/_variables.scss" as *;
          @use "@/styles/_mixins.scss" as *;
        `
      }
    }
  }
})