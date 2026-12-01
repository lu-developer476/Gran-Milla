import {
  type BudgetProfile,
  type Destination,
  type Region,
  type Season,
  type TravelStyle
} from "../data/destinations";

export interface DestinationFilters {
  query?: string;
  region?: Region | "";
  season?: Season | "";
  style?: TravelStyle | "";
  budget?: BudgetProfile | "";
}

export function normalizeSearch(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
}

export function filterDestinations(
  destinations: Destination[],
  filters: DestinationFilters = {}
): Destination[] {
  const query = normalizeSearch(filters.query ?? "");
  return destinations.filter((destination) => {
    const matchesQuery =
      !query ||
      [
        destination.name,
        destination.province,
        destination.region,
        destination.description,
        ...destination.travelStyles
      ].some((value) => normalizeSearch(value).includes(query));

    const matchesRegion = !filters.region || destination.region === filters.region;
    const matchesSeason = !filters.season || destination.bestSeasons.includes(filters.season);
    const matchesStyle = !filters.style || destination.travelStyles.includes(filters.style);
    const matchesBudget = !filters.budget || destination.budgetProfile === filters.budget;
    return matchesQuery && matchesRegion && matchesSeason && matchesStyle && matchesBudget;
  });
}
