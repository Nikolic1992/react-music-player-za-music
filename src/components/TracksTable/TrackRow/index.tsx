import { Heart } from "lucide-react";
import type { ComponentProps } from "react";
import CoverImage from "@/components/ui/CoverImage";
import IconButton from "@/components/ui/IconButton";
import { Pause, Play } from "@/components/ui/Icons";
import Skeleton from "@/components/ui/Skeleton";
import { SubText, Text } from "@/components/ui/Typography";
import type { Track } from "@/services/schemas";
import { cn } from "@/utils/cn";
import { formatSecondsToMSS } from "@/utils/time";

interface TrackRowProps {
  track: Track;
  index: number;
  isActive: boolean;
  isPlaying: boolean;
  isSaved: boolean;
  onClick: () => void;
  onSaveClick: () => void;
}

function TrackRow({
  track,
  index,
  isActive,
  isPlaying,
  isSaved,
  onClick,
  onSaveClick,
}: TrackRowProps) {
  const isPlayable = track.preview !== null;
  const PlaybackIcon = isPlaying ? Pause : Play;

  return (
    <tr
      className={cn(
        "group transition-colors",
        isPlayable ? "cursor-pointer hover:bg-accent" : "opacity-50",
      )}
      title={isPlayable ? undefined : "Preview is not available"}
      onClick={isPlayable ? onClick : undefined}
    >
      <Cell className="rounded-l-[10px] pl-4">
        {/* Clicks bubble up to the row; the button makes the action reachable by keyboard. */}
        <button
          type="button"
          disabled={!isPlayable}
          aria-label={`${isPlaying ? "Pause" : "Play"} ${track.title}`}
          className="grid size-7 place-items-center rounded-md text-muted-foreground group-hover:text-foreground focus-visible:text-foreground"
        >
          <SubText
            className={cn(
              "tabular-nums",
              isActive
                ? "hidden"
                : isPlayable && "group-hover:hidden group-has-[button:focus-visible]:hidden",
            )}
          >
            {String(index + 1).padStart(2, "0")}
          </SubText>
          <PlaybackIcon
            className={cn(
              "size-5",
              isActive
                ? "text-primary"
                : "hidden group-has-[button:focus-visible]:block group-hover:block",
              !isPlayable && "hidden!",
            )}
          />
        </button>
      </Cell>
      <Cell>
        <div className="flex items-center gap-3 md:gap-6">
          <CoverImage
            src={track.album.cover_medium}
            alt={`${track.album.title}'s cover`}
            className="size-[45px] rounded-[10px] md:size-[65px] md:rounded-[15px]"
          />
          <div className="flex min-w-0 flex-col md:gap-1.5">
            <Text className={cn("line-clamp-1 break-all", isActive && "text-primary")}>
              {track.title}
            </Text>
            <SubText className="line-clamp-1 break-all">{track.artist.name}</SubText>
          </div>
        </div>
      </Cell>
      <Cell className="max-md:hidden">
        <SubText className="tabular-nums">{formatSecondsToMSS(track.duration)}</SubText>
      </Cell>
      <Cell className="max-md:hidden">
        <SubText className="line-clamp-1">{track.album.title}</SubText>
      </Cell>
      <Cell className="rounded-r-[10px] pr-0">
        <IconButton
          aria-label={`Save ${track.title}`}
          aria-pressed={isSaved}
          className="mx-auto flex [&_svg]:size-6"
          onClick={(event) => {
            event.stopPropagation();
            onSaveClick();
          }}
        >
          <Heart fill={isSaved ? "currentColor" : "none"} />
        </IconButton>
      </Cell>
    </tr>
  );
}

export function TrackRowSkeleton() {
  return (
    <tr>
      <Cell className="pl-4">
        <Skeleton className="size-7" />
      </Cell>
      <Cell>
        <div className="flex items-center gap-3 md:gap-6">
          <Skeleton className="size-[45px] shrink-0 rounded-[10px] md:size-[65px] md:rounded-[15px]" />
          <div className="flex grow flex-col gap-2.5">
            <Skeleton className="h-5 w-3/4 max-w-80" />
            <Skeleton className="h-4 w-1/2 max-w-60" />
          </div>
        </div>
      </Cell>
      <Cell className="max-md:hidden">
        <Skeleton className="h-5 w-12" />
      </Cell>
      <Cell className="max-md:hidden">
        <Skeleton className="h-5 w-3/4" />
      </Cell>
      <Cell className="pr-0">
        <Skeleton className="mx-auto size-6" />
      </Cell>
    </tr>
  );
}

function Cell({ className, ...props }: ComponentProps<"td">) {
  return <td className={cn("py-2.5 pr-3 md:pr-5", className)} {...props} />;
}

export default TrackRow;
