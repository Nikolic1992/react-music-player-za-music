import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  createContext,
  use,
  useCallback,
  useSyncExternalStore,
  type ComponentProps,
  type KeyboardEvent,
} from "react";
import IconButton from "@/components/ui/IconButton";
import { cn } from "@/utils/cn";

type CarouselRef = UseEmblaCarouselType[0];
type CarouselApi = UseEmblaCarouselType[1];

const CarouselContext = createContext<{ carouselRef: CarouselRef; api: CarouselApi } | null>(null);

function useCarousel() {
  const context = use(CarouselContext);
  if (!context) throw new Error("useCarousel must be used within a <Carousel />");
  return context;
}

/** Subscribes to a boolean read from the Embla API, which lives outside of React. */
function useCarouselFlag(getFlag: (api: NonNullable<CarouselApi>) => boolean) {
  const { api } = useCarousel();
  const subscribe = useCallback(
    (onChange: () => void) => {
      api?.on("select", onChange).on("reInit", onChange);
      return () => {
        api?.off("select", onChange).off("reInit", onChange);
      };
    },
    [api],
  );
  return useSyncExternalStore(subscribe, () => (api ? getFlag(api) : false));
}

export function Carousel({ className, children, ...props }: ComponentProps<"section">) {
  const [carouselRef, api] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    slidesToScroll: "auto",
  });

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") api?.scrollPrev();
    if (event.key === "ArrowRight") api?.scrollNext();
  };

  return (
    <CarouselContext value={{ carouselRef, api }}>
      <section
        aria-roledescription="carousel"
        className={cn("min-w-0", className)}
        onKeyDown={handleKeyDown}
        {...props}
      >
        {children}
      </section>
    </CarouselContext>
  );
}

export function CarouselContent({ className, ...props }: ComponentProps<"ul">) {
  const { carouselRef } = useCarousel();
  return (
    <div ref={carouselRef} className="-m-1 overflow-hidden p-1">
      <ul className={cn("flex touch-pan-y", className)} {...props} />
    </div>
  );
}

export function CarouselItem({ className, ...props }: ComponentProps<"li">) {
  return <li className={cn("shrink-0 grow-0", className)} {...props} />;
}

export function CarouselPrevious() {
  const { api } = useCarousel();
  const canScroll = useCarouselFlag((carousel) => carousel.canScrollPrev());
  return (
    <IconButton
      aria-label="Previous slides"
      withBackground
      disabled={!canScroll}
      onClick={() => api?.scrollPrev()}
    >
      <ChevronLeft />
    </IconButton>
  );
}

export function CarouselNext() {
  const { api } = useCarousel();
  const canScroll = useCarouselFlag((carousel) => carousel.canScrollNext());
  return (
    <IconButton
      aria-label="Next slides"
      withBackground
      disabled={!canScroll}
      onClick={() => api?.scrollNext()}
    >
      <ChevronRight />
    </IconButton>
  );
}
