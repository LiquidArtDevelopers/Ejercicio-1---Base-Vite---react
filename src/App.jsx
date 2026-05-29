// useState es una funcion de React para guardar datos que pueden cambiar.
// En este ejemplo se usa para que el contador recuerde su valor.
import { useState } from 'react'

// Estos imports cargan archivos de imagen desde src/assets.
// Vite procesa estas rutas y nos devuelve una URL valida para usarla en <img>.
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'


import heroImg2 from './assets/hero.png'

// App.css se importa aqui porque contiene estilos usados por este componente.
// index.css queda para estilos globales y App.css para la vista principal.
import './App.css'

// App es un componente de React.
// Un componente es una funcion que devuelve JSX: una estructura parecida a HTML
// que React convierte despues en elementos visibles dentro del navegador.
function App() {
  // useState devuelve dos cosas:
  // count: el valor actual del contador.
  // setCount: la funcion que usamos para cambiar ese valor.
  const [count, setCount] = useState(0)

  // El return indica que interfaz visual devuelve este componente.
  // Todo lo que hay dentro del return es JSX.
  return (
    // Usamos un fragmento <>...</> porque App devuelve varios bloques hermanos.
    // React necesita que cada componente devuelva un unico bloque padre.
    <>
      {/* Primer bloque visible de la aplicacion. */}
      <section id="center">
        <div className="hero">
          {/* Las imagenes usan las variables importadas arriba como valor de src. */}
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
          <img src={heroImg2} alt="" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          // onClick ejecuta una funcion cuando el usuario pulsa el boton.
          // setCount cambia el estado y React vuelve a pintar el componente con el nuevo valor.
          onClick={() => setCount((count) => count + 1)}
        >
          {/* Las llaves permiten meter JavaScript dentro del JSX. */}
          Count is {count}
        </button>
      </section>
      
      {/* Separador visual. No tiene logica de React, solo ayuda al diseno. */}
      <div className="ticks"></div>

      {/* Segundo bloque visible: enlaces de documentacion y comunidad. */}
      <section id="next-steps">
        <div id="docs">
          {/* Este svg reutiliza un simbolo guardado en public/icons.svg. */}
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          {/* Otro icono reutilizado desde public/icons.svg. */}
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

// Exportamos App para poder importarlo desde main.jsx.
// main.jsx lo renderiza dentro del div #root de index.html.
export default App
