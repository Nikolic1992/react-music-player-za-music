import { QueryCache, QueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => toast.error(error.message),
  }),
  defaultOptions: {
    queries: {
      // Preview URLs in the responses expire after about 15 minutes.
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      // Backing off for 1s and 2s usually outlasts Deezer's limit of 50 requests per 5 seconds.
      retry: 2,
      // Genre tracks come from a random radio, so refetching would swap the list being viewed.
      refetchOnWindowFocus: false,
    },
  },
});
