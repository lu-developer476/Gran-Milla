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
- Favoritos de destinos y atractivos, persistidos en el navegador.
- Planificador por días con fechas, cantidad de viajeros y notas.
- Itinerarios guardables, recuperables, exportables a texto e imprimibles como PDF.
- Lista de preparativos por viaje, editable y persistente, con progreso de tareas.
- Evaluación orientativa de jornadas por duración de visitas y distancia geográfica entre paradas.
- Validación de la cantidad de días del itinerario frente a las fechas del viaje.
- Duraciones de visita y tipo de atractivo (punto, área o circuito), con aclaración de que no incluyen traslados.
- Formulario de contacto y envío de itinerarios por correo mediante FormSubmit.
- Solicitud de suscripción al newsletter mediante `mailto:`; el visitante confirma el envío desde su aplicación de correo.

> Las duraciones de visita son estimaciones editoriales y no incluyen traslados. Las distancias del planificador son geográficas en línea recta, no distancias viales ni tiempos de conducción. Los horarios, tarifas, accesos, reservas y condiciones operativas deben verificarse con las fuentes oficiales antes de viajar.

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
      TravelWorkspace.tsx
    context/
      TravelContext.tsx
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

- Inicio: /
- Catálogo: /destinos
- Ficha individual: /destinos/<slug>
- Mi viaje: /mi-viaje
- Contacto: /contacto
- Política de privacidad: /privacidad
- Términos y condiciones: /terminos

Las rutas anteriores basadas en hash continúan aceptándose por compatibilidad.

Los slugs actuales son: ushuaia, el-calafate, bariloche, san-martin-de-los-andes, mendoza, valles-calchaquies, purmamarca, iguazu, sierras-centrales y mar-del-plata.

## Instalación

    git clone https://github.com/lu-developer476/Gran-Milla.git
    cd Gran-Milla
    npm install
    npm run dev

La aplicación estará disponible en localhost:5173.

## Scripts

- npm run dev: servidor local.
- npm run build: verificación TypeScript y build de producción, con páginas HTML estáticas y sitemap.
- npm test: pruebas automatizadas de filtros, favoritos, fechas y evaluación de itinerarios.
- npm run preview: vista previa del build.

## Mi viaje y almacenamiento

La sección **Mi viaje** centraliza favoritos, planificación diaria, viajes guardados, exportación e impresión. Cada itinerario incluye una lista editable de preparativos (reservas, transporte, rutas, clima y documentación) y avisos orientativos para detectar jornadas demasiado cargadas. Los datos se almacenan en `localStorage` del navegador: no requieren cuenta ni base de datos, pero tampoco se sincronizan automáticamente entre dispositivos. Para conservar una copia, exportá el itinerario o imprimilo como PDF.

## Configurar el formulario de contacto en Vercel

1. Definí `VITE_CONTACT_EMAIL=contacto@agenciagranmilla.com` en las variables de entorno del proyecto de Vercel. Esta dirección recibe las consultas y los itinerarios; el newsletter no utiliza FormSubmit.
2. Volvé a desplegar la aplicación para que Vite incorpore la variable al build.
3. Hacé un primer envío desde el formulario y confirmá el formulario desde el correo de activación que envía FormSubmit. Hasta completar esa confirmación, los envíos no llegan al buzón habitual.

La variable se incorpora al frontend porque FormSubmit recibe los envíos directamente desde el navegador; no debe tratarse como una contraseña. Para reducir la exposición del correo, FormSubmit permite utilizar un identificador privado en lugar de la dirección visible. El envío AJAX no incluye una respuesta automática al visitante.

Copiá `.env.example` a `.env.local` para probarlo localmente. En Vercel, cargá la variable en **Settings → Environment Variables** y generá un nuevo deployment.

El newsletter usa `mailto:lucasmontenegroburgos@gmail.com`: abre un mensaje preparado en el cliente de correo del visitante y no registra suscripciones de forma automática.

## Páginas legales y SEO

Las páginas públicas de privacidad y términos están disponibles en `/privacidad` y `/terminos`. El build genera páginas HTML con metadatos específicos para cada destino, `sitemap.xml` y publica `robots.txt`.

La política de privacidad identifica como pendiente la denominación jurídica completa y el domicilio legal del responsable, porque esos datos deben ser confirmados por el titular antes de considerar definitiva la documentación.
