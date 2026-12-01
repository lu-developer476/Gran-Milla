export interface FavoriteReference {
  type: "destination" | "attraction";
  destinationSlug: string;
  attractionName?: string;
}

export function favoriteKey(favorite: FavoriteReference): string {
  return favorite.type === "destination"
    ? "destination:" + favorite.destinationSlug
    : "attraction:" + favorite.destinationSlug + ":" + (favorite.attractionName ?? "");
}

export function isFavoriteInList(favorites: FavoriteReference[], favorite: FavoriteReference): boolean {
  const key = favoriteKey(favorite);
  return favorites.some((item) => favoriteKey(item) === key);
}

export function toggleFavoriteInList(
  favorites: FavoriteReference[],
  favorite: FavoriteReference
): FavoriteReference[] {
  const key = favoriteKey(favorite);
  return isFavoriteInList(favorites, favorite)
    ? favorites.filter((item) => favoriteKey(item) !== key)
    : [...favorites, favorite];
}
