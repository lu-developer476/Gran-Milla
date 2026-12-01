import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export interface FavoriteReference { type: "destination" | "attraction"; destinationSlug: string; attractionName?: string }
export interface PlannedStop { id: string; day: number; destinationSlug: string; attractionName?: string }
export interface TripDraft { id: string; title: string; startDate: string; endDate: string; travelers: number; notes: string; items: PlannedStop[] }
export interface SavedTrip extends TripDraft { savedAt: string }
interface TravelData { favorites: FavoriteReference[]; draft: TripDraft; trips: SavedTrip[] }
interface TravelContextValue extends TravelData {
  toggleFavorite: (favorite: FavoriteReference) => void;
  isFavorite: (favorite: FavoriteReference) => boolean;
  updateDraft: (changes: Partial<Omit<TripDraft, "id" | "items">>) => void;
  addStop: (stop: Omit<PlannedStop, "id">) => void;
  updateStopDay: (stopId: string, day: number) => void;
  removeStop: (stopId: string) => void;
  saveDraft: () => void;
  loadTrip: (trip: SavedTrip) => void;
  deleteTrip: (tripId: string) => void;
  createNewTrip: () => void;
}
const STORAGE_KEY = "gran-milla:travel:v1";
const TravelContext = createContext<TravelContextValue | null>(null);
const createId = () => Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 9);
function createEmptyTrip(): TripDraft {
  return { id: createId(), title: "Mi viaje por Argentina", startDate: "", endDate: "", travelers: 2, notes: "", items: [] };
}
function favoriteKey(favorite: FavoriteReference): string {
  return favorite.type === "destination" ? "destination:" + favorite.destinationSlug : "attraction:" + favorite.destinationSlug + ":" + (favorite.attractionName ?? "");
}
function readTravelData(): TravelData {
  const fallback = { favorites: [], draft: createEmptyTrip(), trips: [] } as TravelData;
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<TravelData>;
    const draft = parsed.draft as TripDraft | undefined;
    return {
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      trips: Array.isArray(parsed.trips) ? parsed.trips : [],
      draft: draft && Array.isArray(draft.items) ? { ...createEmptyTrip(), ...draft } : createEmptyTrip()
    };
  } catch { return fallback; }
}
export function TravelProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<TravelData>(readTravelData);
  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
    catch { /* La aplicación sigue funcionando si el almacenamiento está deshabilitado o lleno. */ }
  }, [data]);
  const toggleFavorite = useCallback((favorite: FavoriteReference) => {
    setData(current => {
      const key = favoriteKey(favorite);
      const exists = current.favorites.some(item => favoriteKey(item) === key);
      return { ...current, favorites: exists ? current.favorites.filter(item => favoriteKey(item) !== key) : [...current.favorites, favorite] };
    });
  }, []);
  const isFavorite = useCallback((favorite: FavoriteReference) => {
    const key = favoriteKey(favorite);
    return data.favorites.some(item => favoriteKey(item) === key);
  }, [data.favorites]);
  const updateDraft = useCallback((changes: Partial<Omit<TripDraft, "id" | "items">>) => {
    setData(current => ({ ...current, draft: { ...current.draft, ...changes } }));
  }, []);
  const addStop = useCallback((stop: Omit<PlannedStop, "id">) => {
    setData(current => ({ ...current, draft: { ...current.draft, items: [...current.draft.items, { ...stop, id: createId() }] } }));
  }, []);
  const updateStopDay = useCallback((stopId: string, day: number) => {
    if (!Number.isInteger(day) || day < 1 || day > 60) return;
    setData(current => ({ ...current, draft: { ...current.draft, items: current.draft.items.map(item => item.id === stopId ? { ...item, day } : item) } }));
  }, []);
  const removeStop = useCallback((stopId: string) => {
    setData(current => ({ ...current, draft: { ...current.draft, items: current.draft.items.filter(item => item.id !== stopId) } }));
  }, []);
  const saveDraft = useCallback(() => {
    setData(current => {
      const savedTrip: SavedTrip = { ...current.draft, savedAt: new Date().toISOString() };
      const exists = current.trips.some(trip => trip.id === savedTrip.id);
      return { ...current, trips: exists ? current.trips.map(trip => trip.id === savedTrip.id ? savedTrip : trip) : [savedTrip, ...current.trips] };
    });
  }, []);
  const loadTrip = useCallback((trip: SavedTrip) => {
    const { savedAt: _savedAt, ...draft } = trip;
    setData(current => ({ ...current, draft: { ...draft, items: [...draft.items] } }));
  }, []);
  const deleteTrip = useCallback((tripId: string) => {
    setData(current => ({ ...current, trips: current.trips.filter(trip => trip.id !== tripId), draft: current.draft.id === tripId ? createEmptyTrip() : current.draft }));
  }, []);
  const createNewTrip = useCallback(() => {
    setData(current => ({ ...current, draft: createEmptyTrip() }));
  }, []);
  const value = useMemo<TravelContextValue>(() => ({
    ...data, toggleFavorite, isFavorite, updateDraft, addStop, updateStopDay, removeStop, saveDraft, loadTrip, deleteTrip, createNewTrip
  }), [data, toggleFavorite, isFavorite, updateDraft, addStop, updateStopDay, removeStop, saveDraft, loadTrip, deleteTrip, createNewTrip]);
  return <TravelContext.Provider value={value}>{children}</TravelContext.Provider>;
}
export function useTravel(): TravelContextValue {
  const context = useContext(TravelContext);
  if (!context) throw new Error("useTravel debe utilizarse dentro de TravelProvider.");
  return context;
}
