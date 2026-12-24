import { Link } from "@tanstack/react-router";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/Carousel";
import Skeleton from "@/components/ui/Skeleton";
import type { Artist } from "@/services/schemas";
import ArtistCard from "./ArtistCard";

const SKELETON_CARDS = 8;

interface ArtistsProps {
  /** Skeleton cards are shown until the artists are available. */
  artists: Artist[] | undefined;
}

function Artists({ artists }: ArtistsProps) {
  return (
    <Carousel aria-label="Top artists" className="mt-5 md:mt-9">
      <CarouselContent>
        {artists
          ? artists.map((artist) => (
              <CarouselItem key={artist.id} className="mr-5">
                <Link
                  to="/artists/$artistId"
                  params={{ artistId: String(artist.id) }}
                  className="group block rounded-xl"
                >
                  <ArtistCard name={artist.name} image={artist.picture_medium} />
                </Link>
              </CarouselItem>
            ))
          : Array.from({ length: SKELETON_CARDS }, (_, index) => (
              <CarouselItem key={index} className="mr-5 flex flex-col items-center gap-3.5">
                <Skeleton className="size-[75px] rounded-full md:size-[95px]" />
                <Skeleton className="h-5 w-16 md:w-24" />
              </CarouselItem>
            ))}
      </CarouselContent>
    </Carousel>
  );
}

export default Artists;
