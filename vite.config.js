import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/Cradiac_bikes/',  // Make sure this is added!
  plugins: [react()],
  server:{
    port: 3000,
  }
})
