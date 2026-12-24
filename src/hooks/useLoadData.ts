import { useQuery } from "@tanstack/react-query";
import {
  loadArtist,
  loadCharts,
  loadGenre,
  loadGenres,
  loadTopRadioTracks,
  search,
} from "@/services/api";

const queryKeys = {
  chart: ["chart"],
  radio: ["radio"],
  genres: ["genres"],
  genre: (genreId: string) => ["genres", genreId],
  artist: (artistId: string) => ["artists", artistId],
  search: (searchQuery: string) => ["search", searchQuery],
} as const;

export function useChart() {
  return useQuery({ queryKey: queryKeys.chart, queryFn: ({ signal }) => loadCharts(signal) });
}

export function useTopRadioTracks() {
  return useQuery({
    queryKey: queryKeys.radio,
    queryFn: ({ signal }) => loadTopRadioTracks(signal),
  });
}

export function useGenres() {
  return useQuery({ queryKey: queryKeys.genres, queryFn: ({ signal }) => loadGenres(signal) });
}

export function useGenre(genreId: string) {
  return useQuery({
    queryKey: queryKeys.genre(genreId),
    queryFn: ({ signal }) => loadGenre(genreId, signal),
  });
}

export function useArtist(artistId: string) {
  return useQuery({
    queryKey: queryKeys.artist(artistId),
    queryFn: ({ signal }) => loadArtist(artistId, signal),
  });
}

export function useSearchTracks(searchQuery: string) {
  return useQuery({
    queryKey: queryKeys.search(searchQuery),
    queryFn: ({ signal }) => search(searchQuery, signal),
    enabled: searchQuery !== "",
  });
}
