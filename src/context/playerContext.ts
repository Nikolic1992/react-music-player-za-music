import { createContext, use, type Dispatch } from "react";
import type { PlayerAction } from "./actions";
import type { PlayerState } from "./playerReducer";

export const PlayerContext = createContext<PlayerState | null>(null);
export const PlayerDispatchContext = createContext<Dispatch<PlayerAction> | null>(null);

export function usePlayerState() {
  const state = use(PlayerContext);
  if (!state) throw new Error("usePlayerState must be used within PlayerContext");
  return state;
}

export function usePlayerDispatch() {
  const dispatch = use(PlayerDispatchContext);
  if (!dispatch) throw new Error("usePlayerDispatch must be used within PlayerDispatchContext");
  return dispatch;
}
