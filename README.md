# Gran Milla

Gran Milla es una aplicación web desarrollada con **React + TypeScript + Vite** para descubrir destinos y experiencias de Argentina. La primera etapa convierte la página de presentación en un catálogo turístico navegable, con fichas individuales, filtros, mapas y enlaces a información oficial.

## Funcionalidades

- Catálogo tipado de diez destinos de Argentina.
- Búsqueda por nombre, provincia, región y estilo de viaje.
- Filtros combinables por región, temporada, tipo de viaje y perfil de gasto orientativo.
- Fichas individuales con descripción, duración sugerida, accesos, puntos de interés y recomendaciones.
- Mapas interactivos de OpenStreetMap y enlaces para abrir cada atractivo.
- Fuentes oficiales para verificar accesos, horarios, tarifas y condiciones.
- Diseño adaptable a móviles y carga diferida de imágenes del catálogo.

> El perfil de gasto y las duraciones son referencias editoriales, no cotizaciones. La información operativa puede cambiar; cada viajero debe verificarla en las fuentes oficiales antes de salir.

## Stack

- React 18
- TypeScript
- Vite
- CSS3
- OpenStreetMap para mapas

## Estructura

Gran-Milla/
  public/images/
  src/
    components/
      DestinationDetail.tsx
      DestinationMap.tsx
      DestinationsExplorer.tsx
      ContactForm.tsx
    config/env.ts
    data/destinations.ts
    styles/global.css
    about.tsx
    App.tsx
    main.tsx
  index.html
  package.json
  tsconfig.json
  vite.config.ts

## Navegación

La aplicación utiliza rutas basadas en hash, por lo que las fichas tienen enlaces compartibles y funcionan al recargar la página:

- Inicio: /#/
- Quiénes somos: /#/about
- Catálogo: /#/destinos
- Ficha individual: /#/destinos/<slug>

Los slugs actuales son: ushuaia, el-calafate, bariloche, san-martin-de-los-andes, mendoza, valles-calchaquies, purmamarca, iguazu, sierras-centrales y mar-del-plata.

## Instalación

    git clone https://github.com/lu-developer476/Gran-Milla.git
    cd Gran-Milla
    npm install
    npm run dev

La aplicación estará disponible en localhost:5173.

## Scripts

- npm run dev: servidor local.
- npm run build: verificación TypeScript y build de producción.
- npm run preview: vista previa del build.

## Próxima etapa

La siguiente etapa puede incorporar planificación de itinerarios, favoritos persistentes, guardado de viajes y un flujo de contacto conectado a un backend.