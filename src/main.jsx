// StrictMode es una herramienta de React para desarrollo.
// No pinta nada en pantalla: ayuda a detectar posibles problemas mientras programamos.
import { StrictMode } from 'react'

// createRoot permite conectar React con un elemento real del HTML.
// En este proyecto lo usaremos para montar la aplicacion dentro de <div id="root">.
import { createRoot } from 'react-dom/client'

// Este CSS es global porque se importa en main.jsx.
// Afecta a toda la aplicacion desde el primer renderizado.
import './index.css'

// App es el componente principal de nuestra aplicacion.
// Lo importamos aqui porque main.jsx es el punto de entrada de React.
import App from './App.jsx'
 
// document.getElementById('root') busca en index.html el div con id="root".
// createRoot(...) crea la raiz de React sobre ese div.
// render(...) indica que componente queremos mostrar dentro de esa raiz.
createRoot(document.querySelector('#root')).render(
  <StrictMode>
    {/* App se escribe como etiqueta porque en React los componentes se usan asi. */}
    <App />
  </StrictMode>,
)

 