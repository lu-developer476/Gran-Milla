import { useEffect, useState } from "react";
import About from "./about";
import DestinationsExplorer from "./components/DestinationsExplorer";
import DestinationDetail from "./components/DestinationDetail";
import TravelWorkspace from "./components/TravelWorkspace";
import { DESTINATIONS } from "./data/destinations";

type Route =
  | { page: "home" }
  | { page: "about" }
  | { page: "travel" }
  | { page: "destination"; slug: string }
  | { page: "not-found" };

function readRoute(): Route {
  const path = window.location.hash.replace(/^#\/?/, "").split("?")[0];
  if (!path || path === "destinos") return { page: "home" };
  if (path === "about") return { page: "about" };
  if (path === "mi-viaje") return { page: "travel" };

  const destinationMatch = path.match(/^destinos\/([^/]+)$/);
  if (destinationMatch) return { page: "destination", slug: destinationMatch[1] };

  return { page: "not-found" };
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => readRoute());

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search + "#/");
    }

    const scrollToCatalogWhenRequested = () => {
      window.requestAnimationFrame(() => document.getElementById("destinos")?.scrollIntoView({ behavior: "auto" }));
    };

    const handleRouteChange = () => {
      const nextRoute = readRoute();
      setRoute(nextRoute);
      if (nextRoute.page === "home" && (window.location.hash === "#/destinos" || window.location.hash === "#destinos")) {
        scrollToCatalogWhenRequested();
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    };

    if (window.location.hash === "#/destinos" || window.location.hash === "#destinos") scrollToCatalogWhenRequested();

    window.addEventListener("hashchange", handleRouteChange);
    return () => window.removeEventListener("hashchange", handleRouteChange);
  }, []);

  useEffect(() => {
    if (route.page === "destination") {
      const destination = DESTINATIONS.find((item) => item.slug === route.slug);
      document.title = destination ? destination.name + " | Gran Milla" : "Destino no encontrado | Gran Milla";
      return;
    }

    document.title = route.page === "about" ? "Quiénes somos | Gran Milla" : route.page === "travel" ? "Mi viaje | Gran Milla" : "Gran Milla | Descubrí Argentina";
  }, [route]);

  const selectedDestination =
    route.page === "destination"
      ? DESTINATIONS.find((destination) => destination.slug === route.slug)
      : undefined;

  return (
    <div className="page-shell">
      <div className="animated-map" aria-hidden="true" />

      <header className="site-header">
        <a className="site-brand" href="#/" aria-label="Gran Milla, volver al inicio">
          <img src="/logo.png" alt="" width="48" height="48" />
          <span>Gran Milla</span>
        </a>
        <nav className="site-nav" aria-label="Navegación principal">
          <a href="#/">Inicio</a>
          <a href="#/destinos">Destinos</a>
          <a href="#/mi-viaje">Mi viaje</a>
          <a href="#/about">Quiénes somos</a>
        </nav>
      </header>

      <main className="container">
        {route.page === "home" && (
          <>
            <header className="hero glass-card">
              <div className="hero-copy">
                <p className="eyebrow">Argentina, kilómetro a kilómetro</p>
                <h1>El viaje empieza cuando encontrás tu próximo destino.</h1>
                <p className="hero-lead">
                  Descubrí regiones, paisajes y experiencias de Argentina. Compará destinos,
                  consultá información práctica y empezá a imaginar tu recorrido.
                </p>
                <a className="primary-link" href="#destinos">Explorar destinos <span aria-hidden="true">↓</span></a>
              </div>
              <div className="hero-brand-image">
                <img src="/logo.png" alt="Identidad visual de Gran Milla" width="220" height="220" fetchPriority="high" />
              </div>
            </header>

            <section className="intro-strip glass-card">
              <div>
                <p className="eyebrow">Viajar con más contexto</p>
                <h2>Inspiración para elegir. Información para decidir.</h2>
              </div>
              <p>
                Argentina cambia de paisaje, clima y cultura a cada tramo. Gran Milla reúne guías
                iniciales para ayudarte a conocer cada lugar con más criterio, respetando sus
                comunidades y ambientes naturales.
              </p>
            </section>

            <DestinationsExplorer />

            <section className="route-section glass-card">
              <p className="eyebrow">Una forma de viajar</p>
              <h2>El camino también forma parte del destino</h2>
              <div className="travel-options-grid">
                <article className="travel-option-card">
                  <h3>Elegí según la temporada</h3>
                  <p>El clima y la disponibilidad de actividades cambian durante el año.</p>
                </article>
                <article className="travel-option-card">
                  <h3>Dejá margen para explorar</h3>
                  <p>Considerá distancias, traslados y tiempos reales entre atractivos.</p>
                </article>
                <article className="travel-option-card">
                  <h3>Consultá fuentes locales</h3>
                  <p>Confirmá accesos, horarios y condiciones antes de cada salida.</p>
                </article>
              </div>
            </section>


          </>
        )}

        {route.page === "about" && <About />}

        {route.page === "travel" && <TravelWorkspace />}

        {route.page === "destination" && selectedDestination && (
          <DestinationDetail destination={selectedDestination} />
        )}

        {route.page === "destination" && !selectedDestination && (
          <section className="not-found glass-card">
            <p className="eyebrow">No encontramos esa ficha</p>
            <h1>Este destino todavía no está disponible.</h1>
            <a className="primary-link" href="#/destinos">Volver a los destinos</a>
          </section>
        )}

        {route.page === "not-found" && (
          <section className="not-found glass-card">
            <p className="eyebrow">Página no encontrada</p>
            <h1>Volvamos a explorar Argentina.</h1>
            <a className="primary-link" href="#/">Ir al inicio</a>
          </section>
        )}

        <footer className="site-footer glass-card" aria-label="Pie de página">
          <p>
            <span className="text-cyber-gold">©</span> {new Date().getFullYear()} Gran Milla ·
            Guías para descubrir Argentina · Información sujeta a actualización
          </p>
        </footer>
      </main>
    </div>
  );
}