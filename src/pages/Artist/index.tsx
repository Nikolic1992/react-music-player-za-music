import { getRouteApi } from "@tanstack/react-router";
import { Users } from "lucide-react";
import TracksTable from "@/components/TracksTable";
import CoverImage from "@/components/ui/CoverImage";
import ErrorMessage from "@/components/ui/ErrorMessage";
import Skeleton from "@/components/ui/Skeleton";
import { MainTitle, SectionTitle, SubText } from "@/components/ui/Typography";
import { useArtist } from "@/hooks/useLoadData";
import { cn } from "@/utils/cn";

const route = getRouteApi("/artists/$artistId");
const photoClassName = "h-44 w-full rounded-[25px] md:size-[350px]";

function Artist() {
  const { artistId } = route.useParams();
  const { data, error, refetch } = useArtist(artistId);

  if (error) return <ErrorMessage message={error.message} onRetry={() => void refetch()} />;

  return (
    <div className="flex flex-col gap-9 pt-7 md:pt-13">
      <div className="flex flex-col gap-4 md:flex-row md:gap-12">
        {data ? (
          <CoverImage
            src={data.artist.picture_big}
            alt={`${data.artist.name}'s photo`}
            loading="eager"
            className={photoClassName}
          />
        ) : (
          <Skeleton className={cn("shrink-0", photoClassName)} />
        )}
        <div className="flex min-w-0 flex-col gap-1 md:gap-3">
          <MainTitle>{data ? data.artist.name : <Skeleton className="h-[1.5em] w-52" />}</MainTitle>
          <div className="flex items-center gap-3 text-muted-foreground">
            <Users aria-hidden className="size-5" />
            {data ? (
              <SubText>{data.artist.nb_fan.toLocaleString("en-US")} Fans</SubText>
            ) : (
              <Skeleton className="h-6 w-28" />
            )}
          </div>
        </div>
      </div>
      <section>
        <SectionTitle>Top Tracks</SectionTitle>
        <TracksTable tracks={data?.tracks} />
      </section>
    </div>
  );
}

export default Artist;
