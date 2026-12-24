import CoverImage from "@/components/ui/CoverImage";
import { Text } from "@/components/ui/Typography";

interface ArtistCardProps {
  name: string;
  image: string | null;
}

function ArtistCard({ name, image }: ArtistCardProps) {
  return (
    <div className="flex w-20 flex-col items-center gap-3.5 md:w-35">
      <CoverImage
        src={image}
        alt={`${name}'s photo`}
        className="size-[75px] rounded-full transition-opacity group-hover:opacity-80 md:size-[95px]"
      />
      <Text className="text-center text-base leading-tight md:text-xl">{name}</Text>
    </div>
  );
}

export default ArtistCard;
