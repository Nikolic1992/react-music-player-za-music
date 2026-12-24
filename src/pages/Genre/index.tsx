import { getRouteApi } from "@tanstack/react-router";
import { Music } from "lucide-react";
import TracksTable from "@/components/TracksTable";
import ErrorMessage from "@/components/ui/ErrorMessage";
import Skeleton from "@/components/ui/Skeleton";
import { MainTitle, SubText } from "@/components/ui/Typography";
import { useGenre } from "@/hooks/useLoadData";

const route = getRouteApi("/genres/$genreId");

function Genre() {
  const { genreId } = route.useParams();
  const { data, error, refetch } = useGenre(genreId);

  if (error) return <ErrorMessage message={error.message} onRetry={() => void refetch()} />;

  return (
    <div className="flex flex-col gap-11 pt-7 md:gap-20 md:pt-13">
      <div className="flex flex-col gap-1">
        <MainTitle>{data ? data.genre.name : <Skeleton className="h-[1.5em] w-52" />}</MainTitle>
        <div className="flex items-center gap-3 text-muted-foreground">
          <Music aria-hidden className="size-5" />
          {data ? <SubText>{data.tracks.length} songs</SubText> : <Skeleton className="h-6 w-20" />}
        </div>
      </div>
      <TracksTable tracks={data?.tracks} />
    </div>
  );
}

export default Genre;
