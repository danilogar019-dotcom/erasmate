import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // npm run preview en el mismo puerto que npm run dev (5173),
  // porque es el único que el backend acepta por CORS
  preview: {
    port: 5173,
    strictPort: true,
  },
})
