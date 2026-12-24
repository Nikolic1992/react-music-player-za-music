import ContentWrapper from "@/components/Layout/ContentWrapper";
import PlaybackControls from "../PlaybackControls";
import ProgressBar from "../ProgressBar";
import TrackInfo from "../TrackInfo";
import type { PlayerLayoutProps } from "../types";
import VolumeControl from "../VolumeControl";

function DesktopPlayer({ track, ...controls }: PlayerLayoutProps) {
  return (
    <ContentWrapper className="flex items-center gap-14">
      <TrackInfo track={track} className="w-72 xl:w-100" />
      <PlaybackControls {...controls} />
      <ProgressBar {...controls} />
      <VolumeControl {...controls} className="w-45 shrink-0" />
    </ContentWrapper>
  );
}

export default DesktopPlayer;
