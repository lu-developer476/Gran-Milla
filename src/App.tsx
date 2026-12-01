import { useEffect, useState, type FormEvent } from "react";
import About from "./about";
import DestinationsExplorer from "./components/DestinationsExplorer";
import DestinationDetail from "./components/DestinationDetail";
import TravelWorkspace from "./components/TravelWorkspace";
import { DESTINATIONS } from "./data/destinations";

const NEWSLETTER_RECIPIENT = "lucasmontenegroburgos@gmail.com";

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
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("");

  function handleNewsletterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = newsletterEmail.trim();
    const subject = "Solicitud de suscripción al newsletter de Gran Milla";
    const body = [
      "Hola, Gran Milla:",
      "",
      "Quiero solicitar la suscripción al newsletter.",
      "",
      "Correo electrónico: " + email,
      "",
      "Saludos."
    ].join("\n");
    const mailto = "mailto:" + NEWSLETTER_RECIPIENT + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

    setNewsletterStatus("Se abrió tu aplicación de correo con la solicitud preparada. Enviá el mensaje para completar la solicitud.");
    window.location.href = mailto;
  }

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

    document.title = route.page === "about" ? "Contacto | Gran Milla" : route.page === "travel" ? "Mi viaje | Gran Milla" : "Gran Milla | Descubrí Argentina";
  }, [route]);

  const selectedDestination =
    route.page === "destination"
      ? DESTINATIONS.find((destination) => destination.slug === route.slug)
      : undefined;

  return (
    <div className="page-shell">
      <header className="site-header">
        <a className="site-brand" href="#/" aria-label="Gran Milla, volver al inicio">
          <img src="/logo.png" alt="Gran Milla" width="68" height="68" />
        </a>
        <nav className="site-nav" aria-label="Navegación principal">
          <a href="#/">Inicio</a>
          <a href="#/destinos">Destinos</a>
          <a href="#/mi-viaje">Mi viaje</a>
          <a href="#/about">Contacto</a>
        </nav>
      </header>

      <main className="container">
        {route.page === "home" && (
          <>
            <header className="hero glass-card">
              <div className="hero-copy">
                <p className="eyebrow">Tu próximo viaje te espera</p>
                <h1>Encontrá tu siguiente destino</h1>
                <p className="hero-lead">
                  Compará destinos, consultá información práctica y empezá a imaginar tu recorrido.
                </p>
                <a className="primary-link" href="#destinos">Explorar destinos <span aria-hidden="true">↓</span></a>
              </div>
            </header>

            <section className="intro-strip glass-card">
              <div>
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
        {route.page === "destination" && selectedDestination && <DestinationDetail destination={selectedDestination} />}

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
          <form className="newsletter-bar" onSubmit={handleNewsletterSubmit}>
            <label htmlFor="newsletter-email">Newsletter</label>
            <div className="newsletter-controls">
              <input
                id="newsletter-email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Ingresá tu correo electrónico"
                value={newsletterEmail}
                onChange={(event) => setNewsletterEmail(event.target.value)}
                required
              />
              <button type="submit">
                Suscribirme
              </button>
            </div>
            {newsletterStatus && <p className="newsletter-status" role="status" aria-live="polite">{newsletterStatus}</p>}
          </form>
          <p className="footer-copyright"><strong>©</strong> 2026 Gran Milla S.R.L. - <strong>Todos los derechos reservados.</strong></p>
          <nav className="footer-legal" aria-label="Información legal">
            <a href="http://servicios.infoleg.gob.ar/infolegInternet/anexos/0-4999/638/texact.htm" target="_blank" rel="noreferrer">Ley 24.240</a>
            <a href="https://almundo.com.ar/legales/condiciones-generales" target="_blank" rel="noreferrer">Condiciones generales</a>
            <a href="https://almundo.com.ar/legales/politica-de-seguridad" target="_blank" rel="noreferrer">Política de seguridad</a>
            <a href="https://almundo.com.ar/legales/politica-de-privacidad" target="_blank" rel="noreferrer">Política de privacidad</a>
            <a href="https://almundo.com.ar/legales/politica-de-uso-del-sitio" target="_blank" rel="noreferrer">Términos y condiciones del uso del sitio</a>
          </nav>
        </footer>
      </main>
    </div>
  );
}
