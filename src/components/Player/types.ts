import type { useAudioPlayer } from "@/hooks/useAudioPlayer";
import type { Track } from "@/services/schemas";

export type PlayerControls = Omit<ReturnType<typeof useAudioPlayer>, "audioProps" | "track">;

export interface PlayerLayoutProps extends PlayerControls {
  track: Track;
}
