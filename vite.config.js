// defineConfig ayuda a escribir la configuracion de Vite con mejor soporte del editor.
// Este archivo no pinta nada en pantalla: configura como se arranca y compila el proyecto.
import { defineConfig } from 'vite'

// Este plugin permite que Vite entienda React y JSX.
// Sin el plugin, Vite no podria transformar correctamente archivos .jsx.
import react from '@vitejs/plugin-react'

// Exportamos la configuracion para que Vite la lea cuando usamos npm run dev o npm run build.
export default defineConfig({
  // Activamos el plugin de React dentro de Vite.
  plugins: [react()],
})
