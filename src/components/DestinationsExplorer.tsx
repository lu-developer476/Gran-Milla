function normalizeSearch(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");
}

import { useMemo, useState } from "react";
import { useTravel } from "../context/TravelContext";
import {
  BUDGET_PROFILES,
  DESTINATIONS,
  REGIONS,
  SEASONS,
  TRAVEL_STYLES,
  type BudgetProfile,
  type Region,
  type Season,
  type TravelStyle
} from "../data/destinations";

export default function DestinationsExplorer() {
  const { isFavorite, toggleFavorite } = useTravel();
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<Region | "">("");
  const [season, setSeason] = useState<Season | "">("");
  const [style, setStyle] = useState<TravelStyle | "">("");
  const [budget, setBudget] = useState<BudgetProfile | "">("");

  const filteredDestinations = useMemo(() => {
    const normalizedQuery = normalizeSearch(query);

    return DESTINATIONS.filter((destination) => {
      const matchesQuery =
        !normalizedQuery ||
        [
          destination.name,
          destination.province,
          destination.region,
          destination.description,
          ...destination.travelStyles
        ].some((value) => normalizeSearch(value).includes(normalizedQuery));

      const matchesRegion = !region || destination.region === region;
      const matchesSeason = !season || destination.bestSeasons.includes(season);
      const matchesStyle = !style || destination.travelStyles.includes(style);
      const matchesBudget = !budget || destination.budgetProfile === budget;

      return matchesQuery && matchesRegion && matchesSeason && matchesStyle && matchesBudget;
    });
  }, [query, region, season, style, budget]);

  const hasFilters = Boolean(query || region || season || style || budget);

  function clearFilters() {
    setQuery("");
    setRegion("");
    setSeason("");
    setStyle("");
    setBudget("");
  }

  return (
    <section className="destinations-section" id="destinos" aria-labelledby="destinations-title">
      <div className="destinations-heading">
        <div>
          <p className="eyebrow">Elegí tu próximo recorrido</p>
          <h2 id="destinations-title">Destinos destacados</h2>
          <p className="section-description">
            Explorá por región, temporada, estilo de viaje o perfil de gasto. Cada ficha reúne
            atractivos, recomendaciones y fuentes oficiales para seguir investigando.
          </p>
        </div>
        <span className="results-count" aria-live="polite">
          {filteredDestinations.length} de {DESTINATIONS.length} destinos
        </span>
      </div>

      <div className="destination-filters" aria-label="Filtros de destinos">
        <label className="search-field">
          <span>Buscar destino</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ej. Bariloche, Jujuy, naturaleza..."
            aria-label="Buscar por destino, provincia o actividad"
          />
        </label>

        <label>
          <span>Región</span>
          <select value={region} onChange={(event) => setRegion(event.target.value as Region | "")}>
            <option value="">Todas las regiones</option>
            {REGIONS.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>

        <label>
          <span>Temporada recomendada</span>
          <select value={season} onChange={(event) => setSeason(event.target.value as Season | "")}>
            <option value="">Todas las temporadas</option>
            {SEASONS.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>

        <label>
          <span>Tipo de viaje</span>
          <select value={style} onChange={(event) => setStyle(event.target.value as TravelStyle | "")}>
            <option value="">Todos los estilos</option>
            {TRAVEL_STYLES.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>

        <label>
          <span>Perfil de gasto</span>
          <select value={budget} onChange={(event) => setBudget(event.target.value as BudgetProfile | "")}>
            <option value="">Todos los perfiles</option>
            {BUDGET_PROFILES.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>

        <button className="filter-reset" type="button" onClick={clearFilters} disabled={!hasFilters}>
          Limpiar filtros
        </button>
      </div>

      <p className="filter-disclaimer">
        El perfil de gasto es orientativo y compara el costo relativo habitual del destino; no es
        una cotización. La temporada recomendada tampoco garantiza disponibilidad o condiciones
        climáticas favorables: verificá siempre la información antes de viajar.
      </p>

      {filteredDestinations.length > 0 ? (
        <div className="destination-grid">
          {filteredDestinations.map((destination) => {
            const favorite = { type: "destination" as const, destinationSlug: destination.slug };
            const saved = isFavorite(favorite);
            return (
            <article key={destination.slug} className="destination-card">
              <a className="destination-card-link" href={"#/destinos/" + destination.slug}>
                <div className="destination-image-wrap">
                  <img
                    className="destination-image"
                    src={destination.image}
                    alt={"Paisaje de " + destination.name}
                    loading="lazy"
                    decoding="async"
                    width="960"
                    height="540"
                  />
                  <span className="destination-region">{destination.region}</span>
                </div>
                <div className="destination-card-content">
                  <p className="destination-province">{destination.province}</p>
                  <h3>{destination.name}</h3>
                  <p className="destination-card-description">{destination.description}</p>
                  <div className="destination-meta">
                    <span>{destination.suggestedStay}</span>
                    <span>{destination.budgetProfile} · orientativo</span>
                  </div>
                  <span className="destination-cta">Ver guía del destino <span aria-hidden="true">→</span></span>
                </div>
              </a>
              <button className="favorite-toggle destination-favorite" type="button" aria-pressed={saved} aria-label={(saved ? "Quitar " : "Guardar ") + destination.name + (saved ? " de favoritos" : " en favoritos")} onClick={() => toggleFavorite(favorite)}>
                <span aria-hidden="true">{saved ? "♥" : "♡"}</span>
              </button>
            </article>
          );
          })}
        </div>
      ) : (
        <div className="empty-results" role="status">
          <h3>No encontramos destinos con esos filtros</h3>
          <p>Probá con otra región, temporada o tipo de experiencia.</p>
          <button className="filter-reset" type="button" onClick={clearFilters}>Ver todos los destinos</button>
        </div>
      )}
    </section>
  );
}