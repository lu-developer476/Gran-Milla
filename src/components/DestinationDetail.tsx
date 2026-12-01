import DestinationMap from "./DestinationMap";
import type { Destination } from "../data/destinations";
import { useTravel } from "../context/TravelContext";

interface DestinationDetailProps {
  destination: Destination;
}

function formatVisitDuration(minutes?: number): string | null {
  if (!minutes || minutes <= 0) return null;
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  if (!hours) return minutes + " min";
  return remaining ? hours + " h " + remaining + " min" : hours + " h";
}

function attractionKindLabel(kind?: "point" | "route" | "area"): string | null {
  if (kind === "route") return "Circuito o recorrido";
  if (kind === "area") return "Área o parque";
  if (kind === "point") return "Punto de interés";
  return null;
}

export default function DestinationDetail({ destination }: DestinationDetailProps) {
  const { isFavorite, toggleFavorite } = useTravel();
  const destinationFavorite = { type: "destination" as const, destinationSlug: destination.slug };
  const destinationSaved = isFavorite(destinationFavorite);
  return (
    <article className="destination-detail">
      <a className="back-link" href="#/destinos">← Volver a destinos</a>

      <header className="destination-detail-hero">
        <img
          src={destination.image}
          alt={"Paisaje representativo de " + destination.name}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="destination-detail-overlay">
          <span className="destination-region">{destination.region}</span>
          <p className="destination-province">{destination.province}</p>
          <div className="destination-title-row"><h1>{destination.name}</h1><button className="favorite-toggle detail-favorite" type="button" aria-pressed={destinationSaved} onClick={() => toggleFavorite(destinationFavorite)}>{destinationSaved ? "♥ Guardado" : "♡ Guardar destino"}</button></div>
          <p>{destination.description}</p>
        </div>
      </header>

      <div className="destination-detail-body">
        <section className="destination-overview">
          <div>
            <p className="eyebrow">Conocé el lugar</p>
            <h2>Una guía para empezar</h2>
            <p>{destination.overview}</p>
          </div>
          <div className="destination-facts" aria-label="Datos orientativos del destino">
            <div><span>Estadía sugerida</span><strong>{destination.suggestedStay}</strong></div>
            <div><span>Mejor época orientativa</span><strong>{destination.bestSeasons.join(" · ")}</strong></div>
            <div><span>Perfil de gasto</span><strong>{destination.budgetProfile}</strong></div>
            <div><span>Ubicación</span><strong>{destination.locationLabel}</strong></div>
          </div>
        </section>

        <section className="destination-highlights" aria-labelledby="highlights-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Qué visitar</p>
              <h2 id="highlights-title">Atractivos y puntos de interés</h2>
            </div>
          </div>
          <div className="attraction-grid">
            {destination.attractions.map((attraction) => {
              const attractionFavorite = { type: "attraction" as const, destinationSlug: destination.slug, attractionName: attraction.name };
              const attractionSaved = isFavorite(attractionFavorite);
              const mapLink =
                "https://www.openstreetmap.org/?mlat=" +
                attraction.coordinates.lat +
                "&mlon=" +
                attraction.coordinates.lng +
                "#map=14/" +
                attraction.coordinates.lat +
                "/" +
                attraction.coordinates.lng;

              return (
                <article className="attraction-card" key={attraction.name}>
                  <div>
                    <h3>{attraction.name}</h3>
                    <p>{attraction.description}</p>
                    {(attraction.estimatedDurationMinutes || attraction.kind || attraction.locality) && (
                      <p className="attraction-meta">
                        {attractionKindLabel(attraction.kind) && <span>{attractionKindLabel(attraction.kind)}</span>}
                        {formatVisitDuration(attraction.estimatedDurationMinutes) && <span>Visita orientativa: {formatVisitDuration(attraction.estimatedDurationMinutes)}</span>}
                        {attraction.locality && <span>Zona: {attraction.locality}</span>}
                      </p>
                    )}
                  </div>
                  <div className="attraction-links">
                    <button className="favorite-inline" type="button" aria-pressed={attractionSaved} onClick={() => toggleFavorite(attractionFavorite)}>{attractionSaved ? "♥ Guardado" : "♡ Guardar atractivo"}</button>
                    <a href={mapLink} target="_blank" rel="noreferrer">Ver ubicación ↗</a>
                    {attraction.sourceUrl && (
                      <a href={attraction.sourceUrl} target="_blank" rel="noreferrer">Información oficial ↗</a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <DestinationMap destination={destination} />

        <section className="destination-practical-grid">
          <article className="practical-card">
            <p className="eyebrow">Cómo llegar</p>
            <h2>Accesos y traslados</h2>
            <p>{destination.howToGetThere}</p>
          </article>
          <article className="practical-card">
            <p className="eyebrow">Conocé la identidad local</p>
            <h2>Una experiencia del lugar</h2>
            <p>{destination.localExperience}</p>
          </article>
        </section>

        <section className="planning-notes">
          <p className="eyebrow">Antes de salir</p>
          <h2>Recomendaciones prácticas</h2>
          <ul>
            {destination.planningAdvice.map((advice) => <li key={advice}>{advice}</li>)}
          </ul>
        </section>

        <section className="official-sources">
          <p className="eyebrow">Información para verificar</p>
          <h2>Fuentes oficiales</h2>
          <p>
            Usá estos sitios para confirmar accesos, horarios, tarifas, condiciones de senderos y
            servicios. Los datos operativos pueden cambiar.
          </p>
          <ul>
            {destination.officialSources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>
              </li>
            ))}
          </ul>
          <p className="source-note">
            Las duraciones de visita y temporadas son referencias editoriales, no horarios ni datos
            operativos verificados. No incluyen traslados. Confirmá accesos, reservas, horarios y
            condiciones vigentes con las fuentes oficiales antes de viajar.
          </p>
        </section>
      </div>
    </article>
  );
}