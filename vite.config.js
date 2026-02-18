import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './', // 相对路径，本地与 GitHub Pages（任意仓库名）均可正常运行
  plugins: [react()],
})
