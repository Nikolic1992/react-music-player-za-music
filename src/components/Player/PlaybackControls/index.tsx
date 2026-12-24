import IconButton from "@/components/ui/IconButton";
import { Pause, Play, SkipLeft, SkipRight } from "@/components/ui/Icons";
import { cn } from "@/utils/cn";
import type { PlayerControls } from "../types";

type PlayButtonProps = Pick<PlayerControls, "isPlaying" | "togglePlay">;

export function PlayButton({ isPlaying, togglePlay }: PlayButtonProps) {
  return (
    <IconButton
      aria-label={isPlaying ? "Pause" : "Play"}
      size="icon-lg"
      withBackground
      onClick={togglePlay}
    >
      {isPlaying ? <Pause /> : <Play />}
    </IconButton>
  );
}

interface PlaybackControlsProps
  extends PlayButtonProps, Pick<PlayerControls, "playNext" | "playPrevious"> {
  className?: string;
}

function PlaybackControls({
  isPlaying,
  togglePlay,
  playNext,
  playPrevious,
  className,
}: PlaybackControlsProps) {
  return (
    <div className={cn("flex shrink-0 items-center gap-6", className)}>
      <IconButton aria-label="Previous track" onClick={playPrevious}>
        <SkipLeft />
      </IconButton>
      <PlayButton isPlaying={isPlaying} togglePlay={togglePlay} />
      <IconButton aria-label="Next track" onClick={playNext}>
        <SkipRight />
      </IconButton>
    </div>
  );
}

export default PlaybackControls;
