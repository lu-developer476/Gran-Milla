import type { Destination } from "../data/destinations";

interface DestinationMapProps {
  destination: Destination;
}

export default function DestinationMap({ destination }: DestinationMapProps) {
  const [west, south, east, north] = destination.mapBounds;
  const mapUrl =
    "https://www.openstreetmap.org/export/embed.html?bbox=" +
    [west, south, east, north].join("%2C") +
    "&layer=mapnik&marker=" +
    destination.coordinates.lat +
    "%2C" +
    destination.coordinates.lng;

  const externalMapUrl =
    "https://www.openstreetmap.org/?mlat=" +
    destination.coordinates.lat +
    "&mlon=" +
    destination.coordinates.lng +
    "#map=11/" +
    destination.coordinates.lat +
    "/" +
    destination.coordinates.lng;

  return (
    <section className="destination-map-section" aria-labelledby="map-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Ubicación y alrededores</p>
          <h2 id="map-title">Explorá el mapa</h2>
        </div>
        <a className="text-link" href={externalMapUrl} target="_blank" rel="noreferrer">
          Abrir mapa completo
        </a>
      </div>
      <div className="map-frame">
        <iframe
          title={"Mapa de " + destination.name}
          src={mapUrl}
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      </div>
      <p className="map-caption">
        El marcador señala la ubicación de referencia de este destino. Los puntos de interés
        aparecen debajo con enlaces para abrir cada ubicación en OpenStreetMap.
      </p>
    </section>
  );
}