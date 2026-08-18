import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwildcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwildcss(),],
})
