import { SectionSubtitle } from "@/components/ui/Typography";

interface GenreCardProps {
  name: string;
  backgroundImage: string | null;
}

function GenreCard({ name, backgroundImage }: GenreCardProps) {
  return (
    <div className="relative grid h-[95px] w-[137px] place-items-center overflow-hidden rounded-[25px] bg-card md:h-[116px] md:w-[220px]">
      {backgroundImage && (
        <img
          src={backgroundImage}
          alt=""
          className="absolute inset-0 size-full object-cover opacity-40 transition-opacity group-hover:opacity-60"
        />
      )}
      <SectionSubtitle className="relative px-2 text-center text-base leading-tight md:text-[22px]">
        {name}
      </SectionSubtitle>
    </div>
  );
}

export default GenreCard;
