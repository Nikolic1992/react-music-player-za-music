import { DESKTOP_MEDIA_QUERY } from "@/common/constants";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import DesktopPlayer from "./DesktopPlayer";
import MobilePlayer from "./MobilePlayer";

function Player() {
  const { audioProps, track, ...controls } = useAudioPlayer();
  const isDesktop = useMediaQuery(DESKTOP_MEDIA_QUERY);
  const PlayerLayout = isDesktop ? DesktopPlayer : MobilePlayer;

  return (
    <>
      {/* Rendered outside of the layouts so that switching between them doesn't stop playback. */}
      <audio {...audioProps} preload="metadata" hidden />
      {track && (
        <section
          aria-label="Player"
          className="fixed inset-x-0 bottom-0 z-30 flex h-(--player-height) items-center rounded-t-[25px] bg-card shadow-[0_-8px_24px_rgb(0_0_0/0.3)] lg:rounded-none"
        >
          <PlayerLayout track={track} {...controls} />
        </section>
      )}
    </>
  );
}

export default Player;
