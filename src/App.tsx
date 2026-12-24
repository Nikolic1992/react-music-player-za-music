import { QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import { useEffect, useReducer } from "react";
import { router } from "@/AppRouter";
import Toaster from "@/components/ui/Toaster";
import { PlayerContext, PlayerDispatchContext } from "@/context/playerContext";
import {
  createInitialState,
  playerReducer,
  SAVED_TRACKS_STORAGE_KEY,
} from "@/context/playerReducer";
import { setStorageValue } from "@/services/localStorage";
import { queryClient } from "@/services/queryClient";

function App() {
  const [state, dispatch] = useReducer(playerReducer, undefined, createInitialState);

  useEffect(() => {
    setStorageValue(SAVED_TRACKS_STORAGE_KEY, state.savedTrackIds);
  }, [state.savedTrackIds]);

  return (
    <QueryClientProvider client={queryClient}>
      <PlayerContext value={state}>
        <PlayerDispatchContext value={dispatch}>
          <RouterProvider router={router} />
          <Toaster />
        </PlayerDispatchContext>
      </PlayerContext>
    </QueryClientProvider>
  );
}

export default App;
