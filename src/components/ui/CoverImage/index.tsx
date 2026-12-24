import { Music } from "lucide-react";
import { cn } from "@/utils/cn";

interface CoverImageProps {
  src: string | null;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
}

/** Artwork with a placeholder, because Deezer doesn't have an image for everything. */
function CoverImage({ src, alt, className, loading = "lazy" }: CoverImageProps) {
  const classes = cn("shrink-0 bg-muted object-cover", className);

  if (!src) {
    return (
      <span role="img" aria-label={alt} className={cn("grid place-items-center", classes)}>
        <Music aria-hidden className="size-1/3 text-muted-foreground" />
      </span>
    );
  }
  return <img src={src} alt={alt} loading={loading} className={classes} />;
}

export default CoverImage;
