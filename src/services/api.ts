import type * as z from "zod/mini";
import { shuffle } from "@/utils/shuffle";
import {
  artistDetailsSchema,
  chartSchema,
  genreSchema,
  listOf,
  radioSchema,
  trackListSchema,
  trackSchema,
} from "./schemas";

const API_PROXY = "/api/proxy";
const TOP_TRACKS_RADIO_ID = 37151;
const MAX_RADIO_ATTEMPTS = 4;

async function request<T extends z.ZodMiniType>(
  path: string,
  schema: T,
  errorMessage: string,
  signal?: AbortSignal,
): Promise<z.output<T>> {
  try {
    const response = await fetch(`${API_PROXY}?${new URLSearchParams({ url: path })}`, { signal });
    if (!response.ok) throw new Error(`Request failed with status ${response.status}`);

    // Deezer reports errors as `{ error }` with a 200 status, which the schema rejects.
    return schema.parse(await response.json());
  } catch (cause) {
    if (signal?.aborted) throw cause;
    throw new Error(errorMessage, { cause });
  }
}

async function loadRadioTracks(radioId: number, errorMessage: string, signal?: AbortSignal) {
  const { data } = await request(
    `/radio/${radioId}/tracks?limit=100`,
    trackListSchema,
    errorMessage,
    signal,
  );
  return data;
}

export function loadTopRadioTracks(signal?: AbortSignal) {
  return loadRadioTracks(TOP_TRACKS_RADIO_ID, "Failed to load radio!", signal);
}

export async function loadCharts(signal?: AbortSignal) {
  const chart = await request("/chart", chartSchema, "Failed to load chart!", signal);
  return { tracks: chart.tracks.data, artists: chart.artists.data };
}

export async function loadGenres(signal?: AbortSignal) {
  const { data } = await request("/genre", listOf(genreSchema), "Failed to load genres!", signal);
  return data.filter((genre) => genre.name.toLowerCase() !== "all");
}

/** Loads a genre with the tracks of one of its radios, picked at random. */
export async function loadGenre(genreId: string, signal?: AbortSignal) {
  const errorMessage = "Failed to load genre!";
  const path = `/genre/${encodeURIComponent(genreId)}`;

  const [genre, radios] = await Promise.all([
    request(path, genreSchema, errorMessage, signal),
    request(`${path}/radios`, listOf(radioSchema), errorMessage, signal),
  ]);

  // Some radios have no tracks, so fall back to another one.
  const candidates = shuffle(radios.data).slice(0, MAX_RADIO_ATTEMPTS);
  for (const radio of candidates) {
    const tracks = await loadRadioTracks(radio.id, errorMessage, signal);
    if (tracks.length > 0) return { genre, tracks };
  }
  return { genre, tracks: [] };
}

export async function loadArtist(artistId: string, signal?: AbortSignal) {
  const errorMessage = "Failed to load artist!";
  const path = `/artist/${encodeURIComponent(artistId)}`;

  const [artist, tracks] = await Promise.all([
    request(path, artistDetailsSchema, errorMessage, signal),
    request(`${path}/top`, trackListSchema, errorMessage, signal),
  ]);
  return { artist, tracks: tracks.data };
}

export function loadTrack(trackId: number) {
  return request(`/track/${trackId}`, trackSchema, "Failed to load track!");
}

export async function search(searchQuery: string, signal?: AbortSignal) {
  const { data } = await request(
    `/search?${new URLSearchParams({ q: searchQuery })}`,
    trackListSchema,
    "Failed to load tracks!",
    signal,
  );
  return data;
}
