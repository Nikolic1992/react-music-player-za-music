import { Link } from "@tanstack/react-router";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/Carousel";
import ErrorMessage from "@/components/ui/ErrorMessage";
import Skeleton from "@/components/ui/Skeleton";
import { SectionTitle } from "@/components/ui/Typography";
import { useGenres } from "@/hooks/useLoadData";
import GenreCard from "./GenreCard";

const SKELETON_CARDS = 10;

function Genres() {
  const { data: genres, error, refetch } = useGenres();

  return (
    <Carousel aria-label="Genres" className="mb-9 flex flex-col gap-5 md:gap-8">
      <div className="flex items-center justify-between">
        <SectionTitle className="text-xl md:text-[25px]">Genres</SectionTitle>
        <div className="flex gap-2">
          <CarouselPrevious />
          <CarouselNext />
        </div>
      </div>
      {error ? (
        <ErrorMessage message={error.message} onRetry={() => void refetch()} />
      ) : (
        <CarouselContent>
          {genres
            ? genres.map((genre) => (
                <CarouselItem key={genre.id} className="mr-2.5 md:mr-5">
                  <Link
                    to="/genres/$genreId"
                    params={{ genreId: String(genre.id) }}
                    className="group block rounded-[25px]"
                  >
                    <GenreCard name={genre.name} backgroundImage={genre.picture_medium} />
                  </Link>
                </CarouselItem>
              ))
            : Array.from({ length: SKELETON_CARDS }, (_, index) => (
                <CarouselItem key={index} className="mr-2.5 md:mr-5">
                  <Skeleton className="h-[95px] w-[137px] rounded-[25px] md:h-[116px] md:w-[220px]" />
                </CarouselItem>
              ))}
        </CarouselContent>
      )}
    </Carousel>
  );
}

export default Genres;
