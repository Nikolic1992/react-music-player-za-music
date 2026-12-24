import { Volume2, VolumeX } from "lucide-react";
import IconButton from "@/components/ui/IconButton";
import Slider from "@/components/ui/Slider";
import { cn } from "@/utils/cn";
import type { PlayerControls } from "../types";

interface VolumeControlProps extends Pick<
  PlayerControls,
  "volume" | "changeVolume" | "toggleMute"
> {
  className?: string;
}

function VolumeControl({ volume, changeVolume, toggleMute, className }: VolumeControlProps) {
  const isMuted = volume === 0;

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <IconButton aria-label={isMuted ? "Unmute" : "Mute"} onClick={toggleMute}>
        {isMuted ? <VolumeX /> : <Volume2 />}
      </IconButton>
      <Slider
        aria-label="Volume"
        aria-valuetext={`${Math.round(volume * 100)}%`}
        value={volume}
        max={1}
        step={0.01}
        onChange={changeVolume}
      />
    </div>
  );
}

export default VolumeControl;
