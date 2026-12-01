const test = require("node:test");
const assert = require("node:assert/strict");
const { DESTINATIONS } = require("./.compiled/data/destinations.js");
const { filterDestinations, normalizeSearch } = require("./.compiled/utils/destinations.js");
const { isFavoriteInList, toggleFavoriteInList } = require("./.compiled/utils/favorites.js");
const { assessDay, getTripDurationDays } = require("./.compiled/utils/itinerary.js");

test("normaliza tildes y mayúsculas al buscar", () => {
  assert.equal(normalizeSearch("  CÓRDOBA  "), "cordoba");
});

test("filtra destinos por texto sin depender de tildes", () => {
  const results = filterDestinations(DESTINATIONS, { query: "Cordoba" });
  assert.equal(results.length, 1);
  assert.equal(results[0].slug, "sierras-centrales");
});

test("combina filtros de región, temporada, estilo y presupuesto", () => {
  const results = filterDestinations(DESTINATIONS, {
    region: "Patagonia",
    season: "Verano",
    style: "Naturaleza",
    budget: "Alto"
  });
  assert.ok(results.length > 0);
  assert.ok(results.every((destination) =>
    destination.region === "Patagonia" &&
    destination.bestSeasons.includes("Verano") &&
    destination.travelStyles.includes("Naturaleza") &&
    destination.budgetProfile === "Alto"
  ));
});

test("sin filtros devuelve todos los destinos", () => {
  assert.deepEqual(filterDestinations(DESTINATIONS), DESTINATIONS);
});

test("agrega y quita favoritos sin confundir destinos con atractivos", () => {
  const destination = { type: "destination", destinationSlug: "bariloche" };
  const attraction = { type: "attraction", destinationSlug: "bariloche", attractionName: "Circuito Chico" };
  const withDestination = toggleFavoriteInList([], destination);
  assert.equal(isFavoriteInList(withDestination, destination), true);
  assert.equal(isFavoriteInList(withDestination, attraction), false);
  const withBoth = toggleFavoriteInList(withDestination, attraction);
  assert.equal(withBoth.length, 2);
  const afterRemoval = toggleFavoriteInList(withBoth, destination);
  assert.equal(afterRemoval.length, 1);
  assert.equal(isFavoriteInList(afterRemoval, attraction), true);
});

test("calcula la duración inclusiva del viaje", () => {
  assert.equal(getTripDurationDays("2026-12-01", "2026-12-01"), 1);
  assert.equal(getTripDurationDays("2024-02-28", "2024-03-01"), 3);
});

test("rechaza fechas inválidas o invertidas", () => {
  assert.equal(getTripDurationDays("2026-12-02", "2026-12-01"), null);
  assert.equal(getTripDurationDays("2026-02-30", "2026-03-02"), null);
});

test("evalúa visitas y advierte trayectos geográficos largos", () => {
  const assessment = assessDay([
    { day: 1, destinationSlug: "ushuaia", attractionName: "Parque Nacional Tierra del Fuego" },
    { day: 1, destinationSlug: "el-calafate", attractionName: "Glaciar Perito Moreno" }
  ], DESTINATIONS);
  assert.ok(assessment.estimatedVisitMinutes > 0);
  assert.ok(assessment.totalStraightLineDistanceKm > 60);
  assert.equal(assessment.longGeographicLegs.length, 1);
});
