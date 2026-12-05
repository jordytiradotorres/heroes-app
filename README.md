# Heroes App

Aplicación frontend para explorar un catálogo de héroes y villanos, consultar sus habilidades, buscar personajes y guardar favoritos. Desarrollada con **React y TypeScript**, integra una API REST con **TanStack Query** y una interfaz construida con **Tailwind CSS y shadcn/ui**.

[Ver aplicación](https://jordytiradotorres.github.io/heroes-app/) · [Repositorio del backend](https://github.com/jordytiradotorres/heroes-app-backend) · [API desplegada](https://heroes-app-backend-p9k5.onrender.com/api/heroes)

## Funcionalidades

- **Catálogo paginado:** tarjetas con imágenes y navegación entre todos los personajes, héroes y villanos.
- **Detalle de personaje:** poderes, estadísticas, equipo, universo y datos personales.
- **Búsqueda:** consulta por nombre o alias y filtro de fuerza mínima.
- **Favoritos:** selección de personajes con persistencia en `localStorage`, sin necesidad de una cuenta.
- **Estadísticas:** resumen del catálogo y seguimiento de favoritos.
- **Navegación con estado en la URL:** página, categoría, pestaña y filtros mediante parámetros de búsqueda.
- **Carga progresiva:** skeletons para vistas de catálogo y detalle; carga diferida de las rutas de búsqueda y administración.

## Tecnologías y herramientas

| Área | Herramientas y aplicación en el proyecto |
| --- | --- |
| Interfaz | React y TypeScript; componentes funcionales, hooks y Context API |
| Desarrollo y compilación | Vite, plugin React y React Compiler mediante Babel |
| Navegación | React Router con `createHashRouter`, rutas anidadas y carga diferida |
| Datos remotos | TanStack Query para consultas, caché y estados de carga; React Query Devtools |
| Cliente HTTP | Axios y una instancia centralizada para la API de héroes |
| Estilos | Tailwind CSS, integración con Vite y `tw-animate-css` |
| Componentes | shadcn/ui y primitivas de Base UI |
| Recursos visuales | Lucide React para iconos y Geist Variable para tipografía |
| Variantes y clases | class-variance-authority y utilidad `cn` |
| Pruebas | Vitest, React Testing Library, jsdom, axios-mock-adapter y snapshots |
| Análisis estático | Oxlint, con configuración en `.oxlintrc.json` |
| Dependencias | Scripts compatibles con npm y archivo de bloqueo `bun.lock` versionado |
| Publicación | GitHub Pages desde `main/docs`, con el proceso de publicación de Pages ejecutado por GitHub |

## Ejecutar en local

### Requisitos

- Node.js 24 o superior y npm.
- Git.
- Una instancia del [backend de Heroes App](https://github.com/jordytiradotorres/heroes-app-backend), local o desplegada.

```bash
git clone https://github.com/jordytiradotorres/heroes-app.git
cd heroes-app
npm install
```

Copia `.env.template` como `.env`:

```bash
cp .env.template .env
```

En PowerShell:

```powershell
Copy-Item .env.template .env
```

Configura la dirección del backend:

```dotenv
# Backend local
VITE_API_URL=http://localhost:3000
```

También puedes conectar el frontend local al backend desplegado:

```dotenv
VITE_API_URL=https://heroes-app-backend-p9k5.onrender.com
```

Usa únicamente la URL de origen, **sin `/api/heroes` y sin una barra final**. El cliente añade las rutas de la API y de las imágenes. La variable se incorpora al código durante la compilación y no debe contener secretos.

Inicia la aplicación:

```bash
npm run dev
```

Abre **http://localhost:5173/heroes-app/** o la dirección que indique Vite si ese puerto está ocupado. Reinicia el servidor de desarrollo después de modificar `.env`.

El repositorio incluye `bun.lock`. Si utilizas Bun, puedes instalar las versiones bloqueadas con `bun install --frozen-lockfile`. No se incluye `package-lock.json`, por lo que `npm ci` no es el comando de instalación inicial.

## Cómo probar la aplicación

1. Recorre el catálogo y alterna entre héroes y villanos.
2. Pulsa la imagen de una tarjeta para consultar los poderes y las estadísticas del personaje.
3. Marca un personaje como favorito, entra en la pestaña de favoritos y recarga la página para comprobar su persistencia.
4. Entra en [Buscar](https://jordytiradotorres.github.io/heroes-app/#/search), escribe un nombre o alias y pulsa **Enter**.
5. Abre **Filters** y ajusta el control de fuerza mínima para refinar los resultados.

## Rutas

La aplicación usa navegación por hash para admitir enlaces directos en GitHub Pages.

| Ruta | Vista |
| --- | --- |
| `/#/` | Catálogo, categorías, favoritos y paginación |
| `/#/heroes/:idSlug` | Detalle de un personaje por ID o slug |
| `/#/search` | Búsqueda y filtro de fuerza mínima |
| `/#/admin` | Vista inicial de administración, pendiente de desarrollo funcional |

En el despliegue, estas rutas se encuentran bajo `/heroes-app/`; por ejemplo, `/heroes-app/#/heroes/clark-kent`.

## Integración con el backend

`src/heroes/api/hero.api.ts` centraliza el cliente Axios. Las acciones consultan la API y preparan los datos para la interfaz, incluyendo las URLs completas de las imágenes.

| Recurso | Endpoint |
| --- | --- |
| Catálogo y categorías | `GET /api/heroes?limit=6&offset=0&category=all` |
| Detalle | `GET /api/heroes/:idOrSlug` |
| Búsqueda | `GET /api/heroes/search` |
| Resumen | `GET /api/heroes/summary` |
| Imágenes | `GET /images/:filename` |

TanStack Query gestiona los datos remotos. Context API gestiona los favoritos, que se guardan en el navegador y no se sincronizan con una cuenta ni con el servidor.

```mermaid
flowchart LR
  Web["🌐 React / Vite"] -->|Consultas y búsqueda HTTP| API["API NestJS en Render"]
  API --> Catalogo["Catálogo en memoria"]
  Web -->|Guardar favoritos| Local["localStorage del navegador"]
```

## Pruebas y comandos

| Comando | Uso |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm test` | Vitest en modo interactivo |
| `npm test -- --run` | Ejecuta las pruebas una vez |
| `npm run lint` | Análisis con Oxlint |
| `npm run lint -- src` | Análisis limitado al código fuente |
| `npm run build` | Ejecuta pruebas, comprueba TypeScript y compila con Vite |
| `npm run preview` | Previsualiza la compilación local |

El comando de lint general también recorre los archivos compilados de `docs/`. Para revisar únicamente el código fuente, utiliza `npm run lint -- src`.

Las pruebas existentes cubren acciones HTTP, hooks de consultas, contexto de favoritos, paginación, estadísticas, páginas y enrutamiento. Combinan mocks de llamadas HTTP y snapshots con pruebas de detalle y resumen que realizan peticiones reales al backend. Para ejecutar la suite completa, inicia antes el backend en `http://localhost:3000`, como indica `.env.test`, con su catálogo inicial disponible.

También existen scripts `test:ui` y `coverage`; requieren instalar los paquetes opcionales `@vitest/ui` y un proveedor de cobertura como `@vitest/coverage-v8`, respectivamente, con una versión compatible con Vitest. Esos paquetes no están declarados actualmente en `package.json`.

## Compilación y publicación en GitHub Pages

```bash
npm run build
npm run preview
```

La configuración de Vite define:

- **Base pública:** `/heroes-app/`.
- **Directorio de salida:** `docs/`.
- **Enrutamiento:** hash, sin necesidad de reglas de reescritura del servidor.

El sitio está configurado para publicarse desde la carpeta **`/docs` de la rama `main`**. Para actualizarlo:

1. Configura `VITE_API_URL` con la URL pública del backend antes de compilar.
2. Ejecuta `npm run build`; si una prueba o la comprobación de tipos falla, la compilación se detiene.
3. Revisa y confirma los archivos generados en `docs/`, junto con los cambios de código que correspondan.
4. Sube los cambios a `main` y comprueba el proceso de publicación de Pages en la pestaña **Actions** del repositorio.

La compilación del frontend se realiza antes de subir `docs/`. El repositorio no incluye un workflow propio en `.github/workflows` que compile el código fuente automáticamente. Cambiar una variable después de compilar requiere generar y publicar de nuevo los archivos estáticos.

## Estructura

```text
src/
├── HeroesApp.tsx       # Proveedores de consultas, favoritos y enrutamiento
├── router/             # Rutas y pruebas de navegación
├── components/
│   ├── custom/         # Paginación, menú, breadcrumbs y cabecera
│   └── ui/             # Componentes de interfaz
├── heroes/
│   ├── actions/        # Consultas HTTP y transformación de respuestas
│   ├── api/            # Cliente Axios
│   ├── components/     # Tarjetas, cuadrícula y estadísticas
│   ├── context/        # Favoritos y persistencia local
│   ├── hooks/          # Hooks de TanStack Query
│   ├── layouts/        # Estructura de las vistas públicas
│   ├── pages/          # Inicio, búsqueda y detalle
│   └── types/          # Interfaces de personajes y respuestas
└── admin/              # Estructura inicial de administración
public/                 # Recursos estáticos
docs/                   # Compilación publicada en GitHub Pages
```

## Alcance actual

El proyecto se centra en la consulta del catálogo y los favoritos. La página de administración es una vista inicial. Los botones de alta, ordenación, cambio de vista y limpieza de filtros, así como los selectores de equipo, categoría, universo y estado de la búsqueda, todavía no tienen comportamiento implementado. Los filtros funcionales de esa pantalla son el nombre o alias y la fuerza mínima.

El catálogo, los detalles y las imágenes dependen de la disponibilidad del backend. Sus datos se almacenan en memoria y se restablecen al reiniciar el servicio. Los favoritos permanecen en el navegador hasta que se eliminan o se borran sus datos locales.

## Autor

**Jordy Tirado Torres** · [GitHub](https://github.com/jordytiradotorres) · [LinkedIn](https://www.linkedin.com/in/jordytiradotorres-developer/)
