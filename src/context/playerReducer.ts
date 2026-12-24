import { getStorageValue } from "@/services/localStorage";
import { savedTrackIdsSchema, type Track } from "@/services/schemas";
import type { PlayerAction } from "./actions";

export const SAVED_TRACKS_STORAGE_KEY = "savedTrackIds";

export interface PlayerState {
  track: Track | null;
  tracks: Track[];
  isPlaying: boolean;
  savedTrackIds: number[];
}

export function createInitialState(): PlayerState {
  return {
    track: null,
    tracks: [],
    isPlaying: false,
    savedTrackIds: getStorageValue(SAVED_TRACKS_STORAGE_KEY, savedTrackIdsSchema) ?? [],
  };
}

/** Finds the closest playable track in the given direction, wrapping around the playlist. */
function getAdjacentTrack({ track, tracks }: PlayerState, step: 1 | -1) {
  const currentIndex = tracks.findIndex(({ id }) => id === track?.id);
  if (currentIndex === -1) return track;

  for (let offset = 1; offset < tracks.length; offset++) {
    const index = (currentIndex + step * offset + tracks.length) % tracks.length;
    const candidate = tracks[index];
    if (candidate?.preview) return candidate;
  }
  return track;
}

export function playerReducer(state: PlayerState, action: PlayerAction): PlayerState {
  switch (action.type) {
    case "PLAY_TRACK":
      if (!action.track.preview) return state;
      return { ...state, track: action.track, tracks: action.tracks, isPlaying: true };

    case "TOGGLE_PLAY":
      return state.track ? { ...state, isPlaying: !state.isPlaying } : state;

    case "SET_PLAYING":
      return state.isPlaying === action.isPlaying
        ? state
        : { ...state, isPlaying: action.isPlaying };

    case "NEXT_SONG":
      return { ...state, track: getAdjacentTrack(state, 1) };

    case "PREV_SONG":
      return { ...state, track: getAdjacentTrack(state, -1) };

    case "REFRESH_PREVIEW": {
      const refresh = (track: Track) =>
        track.id === action.trackId ? { ...track, preview: action.preview } : track;
      return {
        ...state,
        track: state.track && refresh(state.track),
        tracks: state.tracks.map(refresh),
      };
    }

    case "PLAYBACK_FAILED":
      return state.track?.id === action.trackId ? { ...state, isPlaying: false } : state;

    case "TOGGLE_SAVE_TRACK":
      return {
        ...state,
        savedTrackIds: state.savedTrackIds.includes(action.trackId)
          ? state.savedTrackIds.filter((id) => id !== action.trackId)
          : [...state.savedTrackIds, action.trackId],
      };
  }
}
