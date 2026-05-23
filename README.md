# Ejercicio 1 - Base Vite + React

Este stack es el primer contacto con una aplicacion React creada con Vite.

La idea no es construir todavia una aplicacion grande. La idea es entender el
flujo minimo:

```txt
index.html -> src/main.jsx -> src/App.jsx -> navegador
```

## 1. Como arrancar el proyecto

Instalar dependencias, si no existen:

```bash
npm install
```

Arrancar el servidor de desarrollo:

```bash
npm run dev
```

Comprobar errores de codigo:

```bash
npm run lint
```

Generar una version de produccion:

```bash
npm run build
```

## 2. Archivos principales

```txt
Ejercicio 1 - Base Vite + react/
  index.html
  package.json
  vite.config.js
  eslint.config.js
  public/
    favicon.svg
    icons.svg
  src/
    main.jsx
    App.jsx
    index.css
    App.css
    assets/
      hero.png
      react.svg
      vite.svg
```

## 3. Flujo de React

### `index.html`

Es el HTML inicial que recibe el navegador.

La linea importante es:

```html
<div id="root"></div>
```

Ese div empieza vacio. React lo usara como punto de montaje.

Despues se carga:

```html
<script type="module" src="/src/main.jsx"></script>
```

Eso significa: "navegador, empieza a ejecutar JavaScript desde `src/main.jsx`".

### `src/main.jsx`

Es el punto de entrada de React.

Importa:

| Import | Para que sirve |
| --- | --- |
| `StrictMode` | Ayuda a detectar problemas durante el desarrollo |
| `createRoot` | Conecta React con el HTML real |
| `./index.css` | Carga estilos globales |
| `App` | Carga el componente principal |

La linea clave es:

```jsx
createRoot(document.getElementById('root')).render(<App />)
```

Lectura paso a paso:

1. `document.getElementById('root')` busca el div de `index.html`.
2. `createRoot(...)` crea la raiz de React.
3. `.render(...)` indica que queremos mostrar el componente `App`.

### `src/App.jsx`

`App` es un componente.

En React, un componente suele ser una funcion que devuelve JSX:

```jsx
function App() {
  return (
    <h1>Hola React</h1>
  )
}
```

En este ejercicio, `App` importa imagenes, estilos y `useState`.

`useState` sirve para guardar un dato que puede cambiar. En este caso guarda el
numero del contador.

```jsx
const [count, setCount] = useState(0)
```

Lectura sencilla:

- `count` es el valor actual.
- `setCount` cambia el valor.
- `0` es el valor inicial.

Cuando pulsamos el boton, se ejecuta:

```jsx
setCount((count) => count + 1)
```

React actualiza el valor y vuelve a pintar la parte necesaria de la pantalla.

## 4. JSX

JSX se parece a HTML, pero permite usar JavaScript dentro con llaves:

```jsx
Count is {count}
```

Tambien permite usar componentes como etiquetas:

```jsx
<App />
```

Regla importante:

```txt
Los componentes de React empiezan por mayuscula.
```

Por eso escribimos `App`, no `app`.

## 5. Estilos

Hay dos CSS:

| Archivo | Uso |
| --- | --- |
| `src/index.css` | Estilos globales, importados desde `main.jsx` |
| `src/App.css` | Estilos de la interfaz que devuelve `App.jsx` |

Esta separacion ayuda a entender que no todos los estilos tienen el mismo alcance.

## 6. Resumen del ejercicio

Al terminar este ejercicio, el alumno debe poder explicar:

- que `index.html` tiene el div donde se monta React,
- que `main.jsx` arranca React,
- que `App.jsx` contiene el primer componente,
- que los imports cargan dependencias, estilos o imagenes,
- que un componente es una funcion que devuelve JSX,
- que `useState` permite guardar un dato que cambia,
- que al cambiar el estado React actualiza la vista.
