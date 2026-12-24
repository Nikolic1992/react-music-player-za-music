import CoverImage from "@/components/ui/CoverImage";
import { SubText, Text } from "@/components/ui/Typography";
import type { Track } from "@/services/schemas";
import { cn } from "@/utils/cn";

interface TrackInfoProps {
  track: Track;
  className?: string;
}

function TrackInfo({ track, className }: TrackInfoProps) {
  return (
    <span className={cn("flex min-w-0 shrink-0 items-center gap-4 lg:gap-6", className)}>
      <CoverImage
        src={track.album.cover_medium}
        alt={`${track.album.title}'s cover`}
        loading="eager"
        className="size-[45px] rounded-[10px] md:size-[65px] md:rounded-[15px]"
      />
      <span className="flex min-w-0 flex-col lg:gap-1">
        <Text className="truncate">{track.title}</Text>
        <SubText className="truncate text-muted-foreground">{track.artist.name}</SubText>
      </span>
    </span>
  );
}

export default TrackInfo;
