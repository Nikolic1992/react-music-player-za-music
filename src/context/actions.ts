import type { Track } from "@/services/schemas";

export type PlayerAction =
  | { type: "PLAY_TRACK"; track: Track; tracks: Track[] }
  | { type: "TOGGLE_PLAY" }
  | { type: "SET_PLAYING"; isPlaying: boolean }
  | { type: "NEXT_SONG" }
  | { type: "PREV_SONG" }
  | { type: "REFRESH_PREVIEW"; trackId: number; preview: string }
  | { type: "PLAYBACK_FAILED"; trackId: number }
  | { type: "TOGGLE_SAVE_TRACK"; trackId: number };
