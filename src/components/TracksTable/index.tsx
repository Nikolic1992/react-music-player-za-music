import { SubText } from "@/components/ui/Typography";
import { usePlayerDispatch, usePlayerState } from "@/context/playerContext";
import type { Track } from "@/services/schemas";
import TrackRow, { TrackRowSkeleton } from "./TrackRow";

const SKELETON_ROWS = 9;

interface TracksTableProps {
  /** Skeleton rows are shown until the tracks are available. */
  tracks: Track[] | undefined;
}

function TracksTable({ tracks }: TracksTableProps) {
  const dispatch = usePlayerDispatch();
  const { track: activeTrack, isPlaying, savedTrackIds } = usePlayerState();

  if (tracks?.length === 0) {
    return <SubText className="block py-6 text-muted-foreground">No tracks available</SubText>;
  }

  const handleTrackClick = (track: Track) => {
    if (track.id === activeTrack?.id) {
      dispatch({ type: "TOGGLE_PLAY" });
    } else if (tracks) {
      dispatch({ type: "PLAY_TRACK", track, tracks });
    }
  };

  return (
    <table className="w-full table-fixed border-separate border-spacing-0" aria-busy={!tracks}>
      <thead className="text-left text-base text-muted-foreground md:text-lg [&_th]:border-b [&_th]:py-5 [&_th]:font-normal">
        <tr>
          <th className="w-14 pl-4 md:w-18">#</th>
          <th>Song name</th>
          <th className="w-20 max-md:hidden lg:w-36">Time</th>
          <th className="w-1/4 max-md:hidden lg:w-[35%]">Album name</th>
          <th className="w-18 text-center md:w-24">Action</th>
        </tr>
      </thead>
      <tbody>
        {tracks
          ? tracks.map((track, index) => {
              const isActive = track.id === activeTrack?.id;
              return (
                <TrackRow
                  key={track.id}
                  track={track}
                  index={index}
                  isActive={isActive}
                  isPlaying={isActive && isPlaying}
                  isSaved={savedTrackIds.includes(track.id)}
                  onClick={() => handleTrackClick(track)}
                  onSaveClick={() => dispatch({ type: "TOGGLE_SAVE_TRACK", trackId: track.id })}
                />
              );
            })
          : Array.from({ length: SKELETON_ROWS }, (_, index) => <TrackRowSkeleton key={index} />)}
      </tbody>
    </table>
  );
}

export default TracksTable;
