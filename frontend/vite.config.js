import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  optimizeDeps: {
    // On force Vite à bien préparer ces bibliothèques au démarrage
    include: ['tslib', '@supabase/supabase-js']
  }
})