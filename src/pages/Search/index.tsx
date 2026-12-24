import { Search as SearchIcon } from "lucide-react";
import { useState } from "react";
import { SEARCH_DEBOUNCE_MS } from "@/common/constants";
import TracksTable from "@/components/TracksTable";
import ErrorMessage from "@/components/ui/ErrorMessage";
import Input from "@/components/ui/Input";
import { SectionSubtitle } from "@/components/ui/Typography";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useSearchTracks } from "@/hooks/useLoadData";

function Search() {
  const [inputValue, setInputValue] = useState("");
  const searchQuery = inputValue.trim();
  const debouncedQuery = useDebouncedValue(searchQuery, SEARCH_DEBOUNCE_MS);
  const { data, error, refetch } = useSearchTracks(debouncedQuery);

  // Until the debounce settles, the results still belong to the previous query.
  const isSettled = searchQuery === debouncedQuery;
  const tracks = isSettled ? data : undefined;

  return (
    <div className="flex flex-col gap-6 pt-7 md:gap-16 md:pt-13">
      <h1 className="sr-only">Search</h1>
      <div className="mx-auto w-full lg:w-[70%]">
        <Input
          type="search"
          aria-label="Search tracks"
          placeholder="Search..."
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          startIcon={SearchIcon}
        />
      </div>
      {searchQuery && (
        <section>
          <SectionSubtitle className="mb-4 wrap-break-word md:mb-7">
            Results by: {searchQuery}
          </SectionSubtitle>
          {isSettled && error ? (
            <ErrorMessage message={error.message} onRetry={() => void refetch()} />
          ) : tracks?.length === 0 ? (
            <SectionSubtitle role="status" className="text-muted-foreground">
              Nothing was found :(
            </SectionSubtitle>
          ) : (
            <TracksTable tracks={tracks} />
          )}
        </section>
      )}
    </div>
  );
}

export default Search;
