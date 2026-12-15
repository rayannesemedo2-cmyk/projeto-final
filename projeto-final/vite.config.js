import react from '@vitejs/plugin-react' // traz as ferramentas de que vite precisa
import { defineConfig } from 'vite'
import tailwindcss from "@tailwindcss/vite"
// configuracxoa do vite que ativa o react e tailwuind
export default defineConfig({
  plugins: [react(), tailwindcss()],
})