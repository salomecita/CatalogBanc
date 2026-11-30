# Catálogo Banc

Este proyecto muestra una página web con nueve bancos destacados de Colombia. Permite buscar bancos, filtrar el catálogo y abrir la información sobre una entidad.

> Esta guía está escrita para una persona que empieza a aprender programación. No necesitas entender todo antes de leer. Puedes avanzar de arriba abajo y probar los cambios pequeños sugeridos.

## Qué vas a aprender mientras revisas el proyecto

- Cómo se organiza una aplicación React.
- Qué hace cada carpeta y archivo.
- Cómo aparecen los datos en la página.
- Cómo funciona un buscador.
- Cómo cambiar colores y textos.
- Cómo ejecutar el proyecto en tu computadora.

## Antes de empezar

Este proyecto utiliza:

- **React**: construye la pantalla a partir de piezas llamadas componentes.
- **Vite**: abre el proyecto en un servidor local y prepara la versión final.
- **JavaScript**: contiene la lógica y los datos.
- **JSX**: mezcla JavaScript con etiquetas parecidas a HTML.
- **CSS**: decide los colores, tamaños y adaptación a teléfonos o computadores.
- **npm**: instala herramientas y ejecuta comandos.

Una analogía sencilla: React es el constructor, JavaScript explica qué hacer, JSX dibuja las piezas visibles y CSS las decora.

## Instalación inicial

Abre una terminal dentro de la carpeta del proyecto y ejecuta:

```bash
npm install
```

Ese comando lee `package.json` y descarga todo lo necesario.

Para iniciar la página:

```bash
npm run dev
```

La terminal mostrará una dirección como `http://127.0.0.1:5173/`. Ábrela en el navegador.

## Ideas básicas necesarias

### Componente

Un componente es una parte reutilizable de la página.

Por ejemplo, `Header.jsx` dibuja el encabezado. `Button.jsx` dibuja botones con estilos comunes.

Un componente tiene esta forma general:

```jsx
function NombreDelComponente() {
  return (
    <div>Contenido visible</div>
  )
}
```

- `function` crea el componente.
- `return` indica qué aparece en pantalla.
- Las etiquetas como `<div>` o `<h1>` representan elementos HTML.

### JSX

JSX permite escribir etiquetas dentro de JavaScript:

```jsx
<h1>Encuentra tu banco</h1>
```

Cuando se necesita JavaScript dentro de esas etiquetas, se utilizan llaves:

```jsx
<h1>{bank.name}</h1>
```

Aquí `bank.name` significa: toma el nombre guardado en el objeto `bank`.

### Estado

El estado es información que puede cambiar mientras la página está abierta.

Ejemplo:

```jsx
const [query, setQuery] = useState('')
```

- `query` contiene el texto buscado.
- `setQuery` cambia ese texto.
- `''` es el valor inicial: una caja vacía.

### Propiedades

Las propiedades, conocidas como props, permiten enviar datos a un componente:

```jsx
<Header page="home" />
```

Dentro de `Header.jsx` se recibe:

```jsx
function Header({ page }) {
  // Aquí page contiene "home".
}
```

## Estructura completa

```text
CatalogBanc/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── Header.jsx
    │   ├── Button.jsx
    │   └── BankModal.jsx
    ├── pages/
    │   ├── Home.jsx
    │   └── About.jsx
    ├── hooks/
    │   └── useFetch.js
    └── services/
        └── api.js
```

## Qué hace cada archivo

### `index.html`

Es la única página HTML real del proyecto. Contiene:

```html
<div id="root"></div>
```

React utiliza ese contenedor llamado `root` para colocar toda la aplicación dentro.

### `src/main.jsx`

Este archivo inicia React.

El recorrido comienza aquí:

1. Carga los estilos desde `index.css`.
2. Importa el componente principal `App`.
3. Busca el elemento `root` en `index.html`.
4. Coloca `App` dentro de ese elemento.

```jsx
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

Puedes imaginar que `main.jsx` abre la puerta y entrega el control a `App.jsx`.

### `src/App.jsx`

Este archivo decide qué página se muestra.

Mira la parte de la dirección después de `#`:

- `#inicio` muestra la página `Home`.
- `#sobre` muestra la página `About`.

```jsx
const getPage = () => window.location.hash === '#sobre' ? 'about' : 'home'
```

Luego decide qué componente dibujar:

```jsx
{page === 'about' ? <About /> : <Home />}
```

El símbolo `?` significa “si se cumple”. Por tanto:

- Si la página es `about`, dibuja `<About />`.
- Si no, dibuja `<Home />`.

`App.jsx` también ejecuta `useEffect` para escuchar cambios en el enlace. Cuando pulsas Sobre o Inicio, React cambia la vista sin recargar el sitio completo.

### `src/components/Header.jsx`

Dibuja el nombre del proyecto y la navegación superior.

Recibe `page` desde `App.jsx` y utiliza ese valor para añadir la clase `active` al enlace correspondiente:

```jsx
className={page === 'home' ? 'nav-link active' : 'nav-link'}
```

Así se resalta visualmente la página actual.

Los iconos provienen de la librería `lucide-react`.

### `src/components/Button.jsx`

Es un botón reutilizable.

Recibe:

- `children`: texto o elementos colocados dentro del botón.
- `variant`: variante visual, como `primary` o `dark`.
- `className`: clase adicional opcional.
- `...props`: otras propiedades, como `onClick` o `disabled`.

Ejemplo:

```jsx
<Button variant="dark" onClick={() => setQuery('')}>
  Limpiar
</Button>
```

Aquí el componente crea el botón y usa `setQuery('')` para vaciar el buscador al hacer clic.

### `src/pages/Home.jsx`

Es la página principal del catálogo. Es el archivo más importante para aprender cómo trabaja la interfaz.

Realiza estas acciones:

1. Obtiene los bancos.
2. Guarda el texto del buscador.
3. Guarda el filtro seleccionado.
4. Filtra los bancos.
5. Muestra carga o error.
6. Crea una tarjeta por cada banco encontrado.

#### Obtener los bancos

```jsx
const { data: banks, loading, error } = useFetch(fetchBanks)
```

Esta línea llama al hook `useFetch`.

- `banks` contiene la lista.
- `loading` indica si se están cargando.
- `error` indica si ocurrió un problema.

#### Recordar el texto buscado

```jsx
const [query, setQuery] = useState('')
```

Cuando alguien escribe, `onChange` ejecuta:

```jsx
setQuery(event.target.value)
```

`event.target.value` es lo que la persona acaba de escribir.

#### Recordar el filtro

```jsx
const [filter, setFilter] = useState('Todos')
```

Inicialmente muestra todos los bancos. Al pulsar General o Especializado, `setFilter` cambia ese estado.

#### Buscar coincidencias

```jsx
const filteredBanks = useMemo(() => {
  // Busca y filtra aquí.
}, [banks, filter, query])
```

`useMemo` evita repetir cálculos innecesarios. Solo vuelve a calcular cuando cambian los bancos, el filtro o el texto escrito.

Dentro se ejecuta:

```jsx
banks.filter((bank) => {
  // Comprueba si el banco debe aparecer.
})
```

El método `filter` recorre la lista y conserva solamente los bancos que cumplen las condiciones.

Para buscar texto utiliza:

```jsx
bank.name.toLowerCase().includes(term)
```

- `toLowerCase()` convierte mayúsculas en minúsculas.
- `includes(term)` confirma si el texto buscado está incluido.

También busca en la descripción y en la característica destacada.

#### Estados visibles

Dependiendo del resultado, `Home.jsx` muestra uno de estos casos:

- Carga: `Cargando entidades...`
- Error: `No fue posible cargar el catálogo.`
- Datos: una cuadrícula de tarjetas.
- Sin coincidencias: mensaje vacío y botón para restablecer.

#### Crear las tarjetas

```jsx
filteredBanks.map((bank, index) => (
  // Crear una tarjeta para bank.
))
```

`map` recorre cada banco y crea una tarjeta por cada uno.

Dentro utiliza el valor `bank` para mostrar nombre, descripción, iniciales y colores.

El enlace externo utiliza el nombre del banco:

```jsx
href={`https://www.google.com/search?q=${encodeURIComponent(bank.name)}+Colombia`}
```

Esto abre Google con una búsqueda como `Bancolombia Colombia`.

### `src/components/BankModal.jsx`

Es el componente que muestra una ventana emergente con la información detallada del banco seleccionado.

`Home.jsx` guarda el banco seleccionado en `selectedBank`. Cuando ese estado tiene un banco, React dibuja `BankModal`.

El modal puede cerrarse de tres formas:

- Pulsando el botón con la X.
- Pulsando fuera del cuadro blanco.
- Presionando la tecla Escape.

También bloquea el desplazamiento del fondo mientras está abierto y devuelve el foco al elemento que inició la ventana.

Dentro se muestran:

- Nombre e iniciales del banco.
- Característica destacada.
- Descripción.
- Tipo bancario.
- Categoría.
- Enlace externo de consulta.

### `src/pages/About.jsx`

Muestra una página informativa sobre el propósito del catálogo y explica tres ideas:

- Información responsable.
- Datos organizados.
- Estructura escalable.

No contiene la lógica principal del buscador.

### `src/hooks/useFetch.js`

Un hook guarda un comportamiento reutilizable.

Este hook administra:

- `data`: datos recibidos.
- `loading`: carga en progreso.
- `error`: posible fallo.

Su funcionamiento es:

1. Inicializa `loading` como verdadero.
2. Ejecuta la función `fetcher`.
3. Cuando obtiene datos, los guarda en `data`.
4. Si ocurre un fallo, guarda el error.
5. Al terminar, cambia `loading` a falso.

La limpieza al final evita actualizar un componente que ya dejó de existir:

```jsx
return () => {
  active = false
}
```

### `src/services/api.js`

Contiene la fuente de datos actual.

Los datos están dentro de un arreglo llamado `banks`:

```js
export const banks = [
  // Objetos de bancos.
]
```

Cada objeto representa un banco. Ejemplo:

```js
{
  id: 2,
  name: 'Davivienda',
  initials: 'D',
  type: 'Tradicional',
  category: 'General',
  description: 'Red amplia de oficinas y servicios digitales.',
  highlight: 'Banca digital',
  color: '#e31837',
  accent: '#ffffff',
}
```

Significado de cada dato:

- `id`: número único.
- `name`: nombre mostrado.
- `initials`: texto del logo.
- `type`: clase tradicional.
- `category`: permite usar el filtro General o Especializado.
- `description`: explicación breve.
- `highlight`: característica destacada.
- `color`: color principal del logo.
- `accent`: color del texto o detalle.

La función `fetchBanks()` espera 350 milisegundos y devuelve los datos:

```js
export function fetchBanks() {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(banks), 350)
  })
}
```

Esto simula una carga desde Internet sin necesitar una API externa real.

### `src/index.css`

Contiene todos los estilos visuales.

Al comienzo define colores reutilizables:

```css
--ink: #18211d;
--green: #176b5b;
--green-dark: #114d42;
--line: #dce4de;
--paper: #ffffff;
```

Después usa clases relacionadas con el JSX:

- `.hero` controla el encabezado principal.
- `.search-row` controla el buscador y el botón.
- `.bank-grid` controla la cuadrícula.
- `.bank-card` controla una tarjeta.
- `.nav-link` controla los enlaces de navegación.

## Cómo cambia la pantalla

Supongamos que alguien escribe `Davivienda`:

1. El navegador cambia el estado `query`.
2. React vuelve a ejecutar `Home.jsx`.
3. `filteredBanks` compara el texto con cada banco.
4. Solo Davivienda cumple la condición.
5. React crea una sola tarjeta.

Si alguien cambia el filtro a Especializado:

1. El estado `filter` cambia.
2. Se vuelven a comparar los bancos.
3. Aparecen solo los bancos con `category: 'Especializado'`.
4. React actualiza la cuadrícula.

## Cómo funciona el diseño responsive

Responsive significa que la página se adapta al tamaño disponible.

CSS utiliza reglas `@media`:

```css
@media (max-width: 640px) {
  // Estilos para teléfonos.
}
```

El proyecto cambia así:

- Pantallas grandes: tres columnas de tarjetas.
- Pantallas medianas: dos columnas.
- Pantallas pequeñas: una columna.
- Menos de 375 px: título, buscador y navegación más compactos.

Las unidades principales son:

- `px`: tamaño fijo.
- `%`: porcentaje del contenedor.
- `vw`: porcentaje del ancho de ventana.
- `clamp()`: tamaño mínimo, recomendado y máximo.

## Archivo `package.json`

Este archivo es una ficha de instalación del proyecto.

Contiene:

- El nombre del proyecto.
- Las librerías necesarias.
- Los comandos disponibles.

Comandos principales:

```bash
npm run dev
npm run build
npm run preview
```

- `dev`: abre el servidor de desarrollo.
- `build`: crea la versión final en `dist/`.
- `preview`: muestra localmente la versión final.

## Cómo hacer cambios seguros

### Cambiar un texto

Abre el archivo que muestra ese texto:

- Encabezado: `src/components/Header.jsx`.
- Título principal: `src/pages/Home.jsx`.
- Texto informativo: `src/pages/About.jsx`.

Busca el texto exacto entre etiquetas o comillas y reemplázalo.

### Agregar un banco

Abre `src/services/api.js` y añade un objeto al arreglo `banks`.

```js
{
  id: 10,
  name: 'Nuevo Banco',
  initials: 'NB',
  type: 'Tradicional',
  category: 'General',
  description: 'Descripción breve del banco.',
  highlight: 'Beneficio principal',
  color: '#263238',
  accent: '#ffffff',
}
```

Requisitos:

- Cada objeto debe terminar con una coma.
- Cada propiedad debe tener una coma al final, excepto la última.
- Las comillas deben mantenerse alrededor de textos.
- El último objeto no debe tener una coma obligatoriamente.

### Cambiar los colores

Abre `src/index.css` y modifica las variables:

```css
--ink: #18211d;
--green: #176b5b;
--green-dark: #114d42;
--line: #dce4de;
--paper: #ffffff;
```

Los colores se escriben en formato hexadecimal. Por ejemplo:

- `#ffffff` es blanco.
- `#000000` es negro.
- `#176b5b` es verde oscuro.

### Cambiar el número de columnas

Dentro de `src/index.css`, busca:

```css
.bank-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
```

- Cambiar `repeat(3` a `repeat(2` crea dos columnas.
- Cambiarlo a `repeat(1` crea una columna.

## Comandos útiles

```bash
npm install       # Instala dependencias
npm run dev       # Inicia el proyecto local
npm run build     # Crea dist/
npm run preview   # Previsualiza dist/
```

En VS Code puedes detener el servidor usando `Control + C` dentro de la terminal.

## Problemas frecuentes

### La página no se abre

1. Comprueba que `npm run dev` esté ejecutándose.
2. Lee la dirección que muestra la terminal.
3. Abre esa dirección en el navegador.

### No aparecen los bancos

Revisa `src/services/api.js`:

- Los objetos deben estar entre llaves `{ }`.
- Los objetos deben estar separados por comas.
- Los nombres deben usar comillas.

### La búsqueda no encuentra un banco

Comprueba que el texto exista dentro de:

- `name`.
- `description`.
- `highlight`.

### El diseño se ve extraño

Revisa `src/index.css` y `src/main.jsx`:

- `main.jsx` debe importar `./index.css`.
- Las clases CSS deben coincidir con las usadas en JSX.
- Guarda el archivo y espera a que Vite actualice el navegador.

### Se muestra un error rojo

Lee primero la última parte del mensaje y busca el nombre del archivo indicado. Los problemas más comunes son:

- Falta una coma.
- Falta cerrar una llave `}`.
- Falta cerrar un paréntesis `)`.
- Hay una etiqueta JSX sin cerrar.
- Un archivo importado no existe.

## Resumen visual del flujo

```text
index.html
    ↓
src/main.jsx
    ↓
src/App.jsx
    ↓
¿La dirección termina en #sobre?
    Sí → src/pages/About.jsx
    No → src/pages/Home.jsx
              ↓
         useFetch
              ↓
       src/services/api.js
              ↓
         Lista de bancos
              ↓
       Búsqueda y filtros
              ↓
       Tarjetas bancarias
```

## Próximo ejercicio recomendado

Antes de aprender React avanzado:

1. Cambia el título principal de `Home.jsx`.
2. Cambia un color de `index.css`.
3. Agrega un banco nuevo a `api.js`.
4. Ejecuta `npm run dev` y verifica el resultado.
5. Observa qué archivo debes abrir para cada cambio.

Cuando puedas explicar qué archivo controla un elemento visible, ya tendrás una base clara para seguir aprendiendo JavaScript y React.
