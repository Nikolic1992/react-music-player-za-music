import { Artists, Genres, Hero } from "@/components/HomePage";
import TracksTable from "@/components/TracksTable";
import ErrorMessage from "@/components/ui/ErrorMessage";
import { SectionSubtitle, SectionTitle } from "@/components/ui/Typography";
import { useChart } from "@/hooks/useLoadData";

function Home() {
  const { data: chart, error, refetch } = useChart();

  return (
    <>
      <Hero />
      <Genres />
      {error ? (
        <ErrorMessage message={error.message} onRetry={() => void refetch()} />
      ) : (
        <div className="flex flex-col gap-11 xl:grid xl:grid-cols-[65fr_35fr] xl:gap-22">
          <section className="min-w-0">
            <SectionSubtitle className="text-muted-foreground">Global</SectionSubtitle>
            <SectionTitle>Trending right now</SectionTitle>
            <TracksTable tracks={chart?.tracks} />
          </section>
          <aside className="min-w-0">
            <SectionSubtitle className="text-muted-foreground">Global</SectionSubtitle>
            <SectionTitle>Top Artists</SectionTitle>
            <Artists artists={chart?.artists} />
          </aside>
        </div>
      )}
    </>
  );
}

export default Home;
