import { useMemo, useState, type FormEvent } from "react";
import ContactForm from "./ContactForm";
import { DESTINATIONS } from "../data/destinations";
import { useTravel, type FavoriteReference, type PlannedStop, type SavedTrip } from "../context/TravelContext";
import { assessDay, formatDuration, getTripDurationDays } from "../utils/itinerary";

function favoriteLabel(favorite: FavoriteReference): { title: string; detail: string; href: string } | null {
  const destination = DESTINATIONS.find(item => item.slug === favorite.destinationSlug);
  if (!destination) return null;
  if (favorite.type === "destination") return { title: destination.name, detail: destination.province + " · " + destination.region, href: "#/destinos/" + destination.slug };
  const attraction = destination.attractions.find(item => item.name === favorite.attractionName);
  return attraction ? { title: attraction.name, detail: destination.name + " · " + attraction.description, href: "#/destinos/" + destination.slug } : null;
}
function stopLabel(stop: PlannedStop): string {
  const destination = DESTINATIONS.find(item => item.slug === stop.destinationSlug);
  if (!destination) return "Destino no disponible";
  return stop.attractionName ? destination.name + " · " + stop.attractionName : destination.name + " · Recorrido general";
}
function buildTripSummary(trip: { title: string; startDate: string; endDate: string; travelers: number; items: PlannedStop[]; notes: string; tasks: { label: string; done: boolean }[] }): string {
  const dates = trip.startDate && trip.endDate ? trip.startDate + " al " + trip.endDate : trip.startDate || trip.endDate || "Fechas a definir";
  const lines = [trip.title, "Fechas: " + dates, "Viajeros: " + trip.travelers, "", "Itinerario:"];
  Array.from(new Set(trip.items.map(item => item.day))).sort((a,b) => a-b).forEach(day => {
    lines.push("Día " + day);
    trip.items.filter(item => item.day === day).forEach(item => lines.push("  - " + stopLabel(item)));
  });
  if (trip.notes.trim()) lines.push("", "Notas: " + trip.notes.trim());
  if (trip.tasks.length) { lines.push("", "Preparativos:"); trip.tasks.forEach(task => lines.push((task.done ? "[x] " : "[ ] ") + task.label)); }
  return lines.join("\n");
}
function formatSavedDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Fecha no disponible" : new Intl.DateTimeFormat("es-AR", { dateStyle: "medium" }).format(date);
}

export default function TravelWorkspace() {
  const { favorites, draft, trips, toggleFavorite, updateDraft, addStop, updateStopDay, removeStop, saveDraft, loadTrip, deleteTrip, createNewTrip, toggleTask, addTask, removeTask } = useTravel();
  const [selectedDestinationSlug, setSelectedDestinationSlug] = useState("");
  const [selectedAttractionName, setSelectedAttractionName] = useState("");
  const [selectedDay, setSelectedDay] = useState(1);
  const [newTaskLabel, setNewTaskLabel] = useState("");
  const selectedDestination = DESTINATIONS.find(item => item.slug === selectedDestinationSlug);
  const itinerarySummary = useMemo(() => buildTripSummary(draft), [draft]);
  const tripDays = getTripDurationDays(draft.startDate, draft.endDate);
  const activeDay = tripDays === null ? selectedDay : Math.min(selectedDay, tripDays);
  const days = Array.from(new Set(draft.items.map(item => item.day))).sort((a,b) => a-b);
  const completedTasks = draft.tasks.filter(task => task.done).length;
  const taskProgress = draft.tasks.length ? Math.round((completedTasks / draft.tasks.length) * 100) : 0;
  const validFavorites = favorites.map(favorite => ({ favorite, item: favoriteLabel(favorite) }))
    .filter((entry): entry is { favorite: FavoriteReference; item: NonNullable<ReturnType<typeof favoriteLabel>> } => Boolean(entry.item));

  function handleAddStop(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedDestinationSlug || !Number.isInteger(activeDay) || activeDay < 1 || activeDay > 60) return;
    addStop({ day: activeDay, destinationSlug: selectedDestinationSlug, ...(selectedAttractionName ? { attractionName: selectedAttractionName } : {}) });
    setSelectedAttractionName("");
  }
  function handleAddTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); addTask(newTaskLabel); setNewTaskLabel("");
  }
  function exportItinerary() {
    const blob = new Blob([itinerarySummary], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = (draft.title || "mi-itinerario").toLocaleLowerCase("es").replace(/[^a-z0-9]+/g, "-") + ".txt";
    document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(url);
  }

  return (
    <article className="travel-workspace">
      <header className="workspace-hero glass-card">
        <div><p className="eyebrow">Tu recorrido, en un solo lugar</p><h1>Mi viaje</h1><p className="hero-lead">Guardá lugares que te interesan, organizá cada jornada y compartí tu plan con Gran Milla. Todo queda guardado en este navegador.</p></div>
        <div className="workspace-stats" aria-label="Resumen de tu viaje">
          <div><strong>{favorites.length}</strong><span>Favoritos</span></div><div><strong>{draft.items.length}</strong><span>Paradas</span></div><div><strong>{trips.length}</strong><span>Viajes guardados</span></div>
        </div>
      </header>

      <div className="workspace-columns">
        <section className="workspace-panel glass-card" aria-labelledby="favorites-title">
          <div className="section-heading"><div><p className="eyebrow">Lugares que te interesan</p><h2 id="favorites-title">Mis favoritos</h2></div><span className="results-count">{validFavorites.length} guardados</span></div>
          {validFavorites.length ? <div className="workspace-favorites-list">{validFavorites.map(({ favorite, item }) => (
            <article className="workspace-favorite" key={favorite.type + ":" + favorite.destinationSlug + ":" + (favorite.attractionName ?? "")}>
              <div><span className="favorite-kind">{favorite.type === "destination" ? "Destino" : "Atractivo"}</span><h3><a href={item.href}>{item.title}</a></h3><p>{item.detail}</p></div>
              <button className="icon-action" type="button" onClick={() => toggleFavorite(favorite)} aria-label={"Quitar " + item.title + " de favoritos"}>Quitar</button>
            </article>
          ))}</div> : <div className="workspace-empty"><h3>Todavía no guardaste lugares</h3><p>Desde el catálogo o una ficha, tocá el corazón para sumar destinos y atractivos a esta lista.</p><a className="primary-link" href="#/destinos">Explorar destinos</a></div>}
        </section>

        <section className="workspace-panel glass-card" aria-labelledby="planner-title">
          <div className="section-heading"><div><p className="eyebrow">Organizá las jornadas</p><h2 id="planner-title">Planificador de viaje</h2></div></div>
          <div className="trip-fields">
            <label><span>Nombre del viaje</span><input value={draft.title} onChange={event => updateDraft({ title: event.target.value })} maxLength={80} /></label>
            <div className="trip-fields-row">
              <label><span>Desde</span><input type="date" value={draft.startDate} onChange={event => updateDraft({ startDate: event.target.value, ...(draft.endDate && event.target.value > draft.endDate ? { endDate: event.target.value } : {}) })} /></label>
              <label><span>Hasta</span><input type="date" min={draft.startDate || undefined} value={draft.endDate} onChange={event => updateDraft({ endDate: event.target.value })} /></label>
              <label><span>Viajeros</span><input type="number" min="1" max="30" value={draft.travelers} onChange={event => updateDraft({ travelers: Math.min(30, Math.max(1, Number(event.target.value) || 1)) })} /></label>
            </div>
          </div>
          {draft.startDate && !draft.endDate && <p className="itinerary-distance-note">Completá la fecha de finalización para validar cuántas jornadas tiene el viaje.</p>}
          {draft.startDate && draft.endDate && tripDays === null && <p className="itinerary-warning" role="alert">El rango de fechas no es válido. Revisá el inicio y el final del viaje.</p>}
          {tripDays !== null && <p className="itinerary-distance-note">Duración del viaje: {tripDays} {tripDays === 1 ? "día" : "días"}. Las paradas solo se pueden asignar dentro de ese período.</p>}
          <form className="add-stop-form" onSubmit={handleAddStop}>
            <label><span>Destino</span><select value={selectedDestinationSlug} onChange={event => { setSelectedDestinationSlug(event.target.value); setSelectedAttractionName(""); }} required><option value="">Elegí un destino</option>{DESTINATIONS.map(destination => <option value={destination.slug} key={destination.slug}>{destination.name}</option>)}</select></label>
            <label><span>Atractivo (opcional)</span><select value={selectedAttractionName} onChange={event => setSelectedAttractionName(event.target.value)} disabled={!selectedDestination}><option value="">Recorrido general del destino</option>{selectedDestination?.attractions.map(attraction => <option value={attraction.name} key={attraction.name}>{attraction.name}</option>)}</select></label>
            <label className="day-field"><span>Día</span><input type="number" min="1" max={tripDays ?? 60} value={activeDay} onChange={event => setSelectedDay(Number(event.target.value))} /></label>
            <button type="submit" disabled={!selectedDestinationSlug}>Agregar parada</button>
          </form>
          {draft.items.length ? <div className="itinerary-days">{days.map(day => {
            const dayItems = draft.items.filter(item => item.day === day);
            const assessment = assessDay(dayItems, DESTINATIONS);
            return <section className="itinerary-day" key={day}><h3>Día {day}</h3>
              {tripDays !== null && day > tripDays && <p className="itinerary-warning" role="alert">Esta jornada queda fuera de las fechas del viaje. Mové las paradas a un día entre 1 y {tripDays}.</p>}
              {assessment.estimatedVisitMinutes > 480 && <p className="itinerary-warning">Las visitas suman {formatDuration(assessment.estimatedVisitMinutes)}. Superan una jornada turística de 8 horas, sin contar traslados ni comidas.</p>}
              {assessment.longGeographicLegs.map(leg => <p className="itinerary-warning" key={leg.from + ":" + leg.to}>Entre {leg.from} y {leg.to} hay aproximadamente {Math.round(leg.distanceKm)} km en línea recta. El recorrido por carretera puede ser bastante mayor: verificá el traslado antes de mantener ambas paradas el mismo día.</p>)}
              {dayItems.length > 4 && assessment.estimatedVisitMinutes <= 480 && <p className="itinerary-distance-note">Hay {dayItems.length} paradas. La cantidad por sí sola no determina si la jornada es viable; revisá distancias, horarios y descansos.</p>}
              <p className="itinerary-metrics">Tiempo estimado de visitas: <strong>{formatDuration(assessment.estimatedVisitMinutes)}</strong>{assessment.totalStraightLineDistanceKm > 0.5 && <> · Distancia directa acumulada entre paradas: <strong>{Math.round(assessment.totalStraightLineDistanceKm)} km</strong></>}</p>
              <ol>{dayItems.map(item => <li key={item.id}><span>{stopLabel(item)}</span><label><span className="visually-hidden">Mover a otro día</span><input type="number" aria-label={"Día de " + stopLabel(item)} min="1" max={tripDays ?? 60} value={item.day} onChange={event => updateStopDay(item.id, Math.min(tripDays ?? 60, Number(event.target.value)))} /></label><button className="icon-action" type="button" onClick={() => removeStop(item.id)} aria-label={"Quitar " + stopLabel(item)}>Quitar</button></li>)}</ol>
            </section>;
          })}</div> : <div className="workspace-empty compact"><h3>Tu itinerario está vacío</h3><p>Agregá destinos o atractivos y asignales el día en que pensás visitarlos.</p></div>}
          <p className="itinerary-distance-note">Las duraciones de visita son orientativas y no incluyen traslados. Las distancias se calculan en línea recta entre coordenadas, no sobre rutas; no equivalen a kilómetros ni tiempos de conducción.</p>
          <label className="trip-notes"><span>Notas del viaje</span><textarea rows={3} value={draft.notes} onChange={event => updateDraft({ notes: event.target.value })} placeholder="Traslados pendientes, reservas, horarios a confirmar..." /></label>
          <div className="planner-actions">
            <button type="button" onClick={saveDraft} disabled={!draft.items.length}>Guardar viaje</button>
            <button type="button" className="secondary-action" onClick={exportItinerary} disabled={!draft.items.length}>Exportar .txt</button>
            <button type="button" className="secondary-action" onClick={() => window.print()} disabled={!draft.items.length}>Imprimir / PDF</button>
            <button type="button" className="text-action" onClick={createNewTrip}>Nuevo viaje</button>
          </div>
          <p className="storage-note">Los cambios se guardan automáticamente en el almacenamiento local de este navegador. No se sincronizan entre dispositivos.</p>
        </section>
      </div>

      <section className="trip-checklist glass-card" aria-labelledby="trip-checklist-title">
        <div className="section-heading"><div><p className="eyebrow">Preparativos importantes</p><h2 id="trip-checklist-title">Antes de salir</h2></div><span className="results-count">{completedTasks}/{draft.tasks.length} listos</span></div>
        <p className="section-description">Una planificación realista no termina al elegir lugares. Marcá lo que ya resolviste y agregá pendientes propios; el progreso queda guardado con este viaje.</p>
        <div className="checklist-progress" role="progressbar" aria-label="Preparativos completados" aria-valuemin={0} aria-valuemax={100} aria-valuenow={taskProgress}><span style={{ width: taskProgress + "%" }} /></div>
        <ul className="trip-task-list">{draft.tasks.map(task => <li key={task.id}><label><input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} /><span>{task.label}</span></label><button className="icon-action" type="button" onClick={() => removeTask(task.id)} aria-label={"Eliminar tarea: " + task.label}>Quitar</button></li>)}</ul>
        <form className="add-task-form" onSubmit={handleAddTask}><label htmlFor="new-trip-task">Agregar otro preparativo</label><div><input id="new-trip-task" value={newTaskLabel} onChange={event => setNewTaskLabel(event.target.value)} maxLength={100} placeholder="Ej. Comprar entradas con anticipación" /><button type="submit" disabled={!newTaskLabel.trim()}>Agregar</button></div></form>
      </section>

      <section className="saved-trips-panel glass-card" aria-labelledby="saved-trips-title">
        <div className="section-heading"><div><p className="eyebrow">Tus planes anteriores</p><h2 id="saved-trips-title">Viajes guardados</h2></div><span className="results-count">{trips.length} viajes</span></div>
        {trips.length ? <div className="saved-trips-grid">{trips.map((trip: SavedTrip) => <article className="saved-trip-card" key={trip.id}>
          <div><h3>{trip.title}</h3><p>{trip.items.length} paradas · {trip.travelers} viajeros</p><span>Guardado el {formatSavedDate(trip.savedAt)}</span></div>
          <div className="saved-trip-actions"><button type="button" onClick={() => loadTrip(trip)}>Abrir</button><button type="button" className="text-action" onClick={() => deleteTrip(trip.id)}>Eliminar</button></div>
        </article>)}</div> : <p className="section-description">Cuando guardes un itinerario, va a aparecer acá para que puedas recuperarlo y seguir editándolo.</p>}
      </section>
      <ContactForm itinerarySummary={draft.items.length ? itinerarySummary : ""} />
    </article>
  );
}
