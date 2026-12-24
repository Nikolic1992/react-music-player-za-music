import desktopRadioImage from "@/assets/images/radio-desktop.png";
import tabletRadioImage from "@/assets/images/radio-tablet.png";
import Button from "@/components/ui/Button";
import { Play } from "@/components/ui/Icons";
import { MainTitle, Text } from "@/components/ui/Typography";
import { usePlayerDispatch } from "@/context/playerContext";
import { useTopRadioTracks } from "@/hooks/useLoadData";

function Hero() {
  const dispatch = usePlayerDispatch();
  const { data: tracks = [] } = useTopRadioTracks();
  const firstTrack = tracks.find((track) => track.preview);

  return (
    <section className="my-6 flex items-center justify-between overflow-hidden rounded-[25px] bg-hero px-8 py-10 max-hero:text-center hero:h-[382px] hero:py-0 hero:pr-0 hero:pl-[70px] xl:pl-[123px]">
      <div className="flex flex-col items-start max-hero:w-full max-hero:items-center">
        <MainTitle className="text-[45px]">Radio</MainTitle>
        <Text className="max-hero:max-w-[274px]">
          Pick your todays mood. We will play a perfect mix!
        </Text>
        <Button
          className="mt-8 max-hero:w-full max-hero:max-w-md hero:mt-12"
          disabled={!firstTrack}
          onClick={() => {
            if (firstTrack) dispatch({ type: "PLAY_TRACK", track: firstTrack, tracks });
          }}
        >
          <Play />
          Play
        </Button>
      </div>
      <picture className="shrink-0 max-hero:hidden">
        <source media="(min-width: 1921px)" srcSet={desktopRadioImage} />
        {/* Lazy images aren't downloaded while the parent is hidden on small screens. */}
        <img src={tabletRadioImage} alt="Hands holding radio" loading="lazy" />
      </picture>
    </section>
  );
}

export default Hero;
