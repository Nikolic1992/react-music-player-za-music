import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { DEFAULT_VOLUME } from "@/common/constants";
import { usePlayerDispatch, usePlayerState } from "@/context/playerContext";
import { loadTrack } from "@/services/api";
import type { Track } from "@/services/schemas";

/** Keeps the audio element in sync with the player state and exposes its controls. */
export function useAudioPlayer() {
  const { track, isPlaying } = usePlayerState();
  const dispatch = usePlayerDispatch();

  const audioRef = useRef<HTMLAudioElement>(null);
  const refreshedTrackIdRef = useRef<number>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);
  const [volumeBeforeMute, setVolumeBeforeMute] = useState(DEFAULT_VOLUME);

  const trackId = track?.id;
  const preview = track?.preview ?? undefined;

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !preview) return;

    if (!isPlaying) {
      audio.pause();
      return;
    }

    // A failed source has to be reloaded before it can be played again.
    if (audio.error) audio.load();

    audio.play().catch((error: unknown) => {
      // Source errors are handled by `onError`, and aborts just mean the track changed.
      if (error instanceof DOMException && error.name === "NotAllowedError") {
        dispatch({ type: "SET_PLAYING", isPlaying: false });
      }
    });
  }, [trackId, preview, isPlaying, dispatch]);

  const seek = (time: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const toggleMute = () => {
    if (volume > 0) setVolumeBeforeMute(volume);
    setVolume(volume > 0 ? 0 : volumeBeforeMute);
  };

  const skip = (type: "NEXT_SONG" | "PREV_SONG") => {
    // With a single playable track the state doesn't change, so rewind it here.
    seek(0);
    if (isPlaying) void audioRef.current?.play().catch(() => undefined);
    dispatch({ type });
  };

  /** Preview URLs expire, so a failing track gets one retry with a fresh URL. */
  const recoverFromError = async (failedTrack: Track) => {
    const canRetry = refreshedTrackIdRef.current !== failedTrack.id;
    refreshedTrackIdRef.current = canRetry ? failedTrack.id : null;

    if (canRetry) {
      const freshTrack = await loadTrack(failedTrack.id).catch(() => null);
      if (freshTrack?.preview && freshTrack.preview !== failedTrack.preview) {
        dispatch({
          type: "REFRESH_PREVIEW",
          trackId: failedTrack.id,
          preview: freshTrack.preview,
        });
        return;
      }
      refreshedTrackIdRef.current = null;
    }

    toast.error(`Failed to play "${failedTrack.title}"`);
    dispatch({ type: "PLAYBACK_FAILED", trackId: failedTrack.id });
  };

  return {
    track,
    isPlaying,
    currentTime,
    duration,
    volume,
    seek,
    changeVolume: setVolume,
    toggleMute,
    togglePlay: () => dispatch({ type: "TOGGLE_PLAY" }),
    playNext: () => skip("NEXT_SONG"),
    playPrevious: () => skip("PREV_SONG"),
    audioProps: {
      ref: audioRef,
      src: preview,
      onTimeUpdate: () => setCurrentTime(audioRef.current?.currentTime ?? 0),
      onLoadedMetadata: () => {
        refreshedTrackIdRef.current = null;
        setDuration(audioRef.current?.duration ?? 0);
      },
      onEmptied: () => {
        setCurrentTime(0);
        setDuration(0);
      },
      // The browser can start or stop playback on its own, e.g. through media keys.
      onPlay: () => {
        if (!audioRef.current?.paused) dispatch({ type: "SET_PLAYING", isPlaying: true });
      },
      onPause: () => {
        const audio = audioRef.current;
        if (audio?.paused && !audio.ended) dispatch({ type: "SET_PLAYING", isPlaying: false });
      },
      onEnded: () => skip("NEXT_SONG"),
      onError: () => {
        if (track) void recoverFromError(track);
      },
    },
  };
}
