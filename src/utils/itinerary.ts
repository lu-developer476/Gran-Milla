import type { Attraction, Coordinates, Destination } from "../data/destinations";

export interface ItineraryStop {
  day: number;
  destinationSlug: string;
  attractionName?: string;
}

export interface DistanceLeg {
  from: string;
  to: string;
  distanceKm: number;
}

export interface DayAssessment {
  estimatedVisitMinutes: number;
  totalStraightLineDistanceKm: number;
  longestLegKm: number;
  longGeographicLegs: DistanceLeg[];
}

const EARTH_RADIUS_KM = 6371;
const LONG_GEOGRAPHIC_LEG_KM = 60;
const DEFAULT_ATTRACTION_MINUTES = 180;
const DEFAULT_DESTINATION_MINUTES = 240;

function isValidCoordinates(value: Coordinates | undefined): value is Coordinates {
  return Boolean(
    value &&
    Number.isFinite(value.lat) &&
    Number.isFinite(value.lng) &&
    value.lat >= -90 &&
    value.lat <= 90 &&
    value.lng >= -180 &&
    value.lng <= 180
  );
}

function getAttraction(destination: Destination, attractionName?: string): Attraction | undefined {
  return attractionName
    ? destination.attractions.find((attraction) => attraction.name === attractionName)
    : undefined;
}

function getStopCoordinates(stop: ItineraryStop, destinations: Destination[]): Coordinates | undefined {
  const destination = destinations.find((item) => item.slug === stop.destinationSlug);
  if (!destination) return undefined;
  const attraction = getAttraction(destination, stop.attractionName);
  const coordinates = attraction?.coordinates ?? destination.coordinates;
  return isValidCoordinates(coordinates) ? coordinates : undefined;
}

function getStopDuration(stop: ItineraryStop, destinations: Destination[]): number {
  const destination = destinations.find((item) => item.slug === stop.destinationSlug);
  if (!destination) return DEFAULT_ATTRACTION_MINUTES;
  const attraction = getAttraction(destination, stop.attractionName);
  const value = attraction?.estimatedDurationMinutes;
  if (typeof value === "number" && Number.isFinite(value) && value > 0) return value;
  return stop.attractionName ? DEFAULT_ATTRACTION_MINUTES : DEFAULT_DESTINATION_MINUTES;
}

function haversineDistanceKm(a: Coordinates, b: Coordinates): number {
  const toRadians = (degrees: number) => degrees * Math.PI / 180;
  const latDelta = toRadians(b.lat - a.lat);
  const lngDelta = toRadians(b.lng - a.lng);
  const startLat = toRadians(a.lat);
  const endLat = toRadians(b.lat);
  const haversine =
    Math.sin(latDelta / 2) ** 2 +
    Math.cos(startLat) * Math.cos(endLat) * Math.sin(lngDelta / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(Math.min(1, haversine)));
}

function getStopLabel(stop: ItineraryStop, destinations: Destination[]): string {
  const destination = destinations.find((item) => item.slug === stop.destinationSlug);
  if (!destination) return "Parada";
  const attraction = getAttraction(destination, stop.attractionName);
  return attraction ? attraction.name : destination.name;
}

export function assessDay(stops: ItineraryStop[], destinations: Destination[]): DayAssessment {
  const estimatedVisitMinutes = stops.reduce(
    (total, stop) => total + getStopDuration(stop, destinations),
    0
  );
  const legs: DistanceLeg[] = [];
  let totalStraightLineDistanceKm = 0;
  let longestLegKm = 0;

  for (let index = 1; index < stops.length; index += 1) {
    const from = getStopCoordinates(stops[index - 1], destinations);
    const to = getStopCoordinates(stops[index], destinations);
    if (!from || !to) continue;
    const distanceKm = haversineDistanceKm(from, to);
    totalStraightLineDistanceKm += distanceKm;
    longestLegKm = Math.max(longestLegKm, distanceKm);
    legs.push({
      from: getStopLabel(stops[index - 1], destinations),
      to: getStopLabel(stops[index], destinations),
      distanceKm
    });
  }

  return {
    estimatedVisitMinutes,
    totalStraightLineDistanceKm,
    longestLegKm,
    longGeographicLegs: legs.filter((leg) => leg.distanceKm > LONG_GEOGRAPHIC_LEG_KM)
  };
}

export function getTripDurationDays(startDate: string, endDate: string): number | null {
  if (!startDate || !endDate) return null;
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;
  if (!datePattern.test(startDate) || !datePattern.test(endDate)) return null;
  const start = Date.parse(startDate + "T00:00:00Z");
  const end = Date.parse(endDate + "T00:00:00Z");
  if (!Number.isFinite(start) || !Number.isFinite(end) || end < start) return null;
  if (new Date(start).toISOString().slice(0, 10) !== startDate) return null;
  if (new Date(end).toISOString().slice(0, 10) !== endDate) return null;
  return Math.floor((end - start) / 86400000) + 1;
}

export function formatDuration(minutes: number): string {
  const safeMinutes = Math.max(0, Math.round(minutes));
  const hours = Math.floor(safeMinutes / 60);
  const remainingMinutes = safeMinutes % 60;
  if (hours === 0) return remainingMinutes + " min";
  if (remainingMinutes === 0) return hours + (hours === 1 ? " h" : " h");
  return hours + " h " + remainingMinutes + " min";
}
