import Slider from "@/components/ui/Slider";
import { SubText } from "@/components/ui/Typography";
import { formatSecondsToMSS } from "@/utils/time";
import type { PlayerControls } from "../types";

type ProgressBarProps = Pick<PlayerControls, "currentTime" | "duration" | "seek">;

function ProgressBar({ currentTime, duration, seek }: ProgressBarProps) {
  return (
    <div className="flex w-full items-center gap-4">
      <SubText className="w-12 shrink-0 tabular-nums">{formatSecondsToMSS(currentTime)}</SubText>
      <Slider
        aria-label="Seek"
        aria-valuetext={`${formatSecondsToMSS(currentTime)} of ${formatSecondsToMSS(duration)}`}
        value={currentTime}
        max={duration || 1}
        step={1}
        disabled={duration === 0}
        onChange={seek}
      />
      <SubText className="w-12 shrink-0 text-right text-muted-foreground tabular-nums">
        {formatSecondsToMSS(duration)}
      </SubText>
    </div>
  );
}

export default ProgressBar;
