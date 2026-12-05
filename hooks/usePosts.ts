import { postsService } from "@/services/postsService";
import { Post } from "@/types/Post.type";
import { useInfiniteQuery } from "@tanstack/react-query";

const PAGE_SIZE = 20;

export type FeedMode = "following" | "for-you";

// Prefix shared by both Home feeds. Cache patches (likes, comments, deletes) go
// through setQueriesData/invalidateQueries with this prefix so both stay in sync.
export const FEED_QUERY_KEY = ["posts", "feed"] as const;
export const FEED_MODE_QUERY_KEY = (mode: FeedMode) => [...FEED_QUERY_KEY, mode] as const;

const fetchers: Record<FeedMode, (pageNumber: number, pageSize: number) => Promise<Post[]>> = {
  "following": postsService.getFeed,
  "for-you": postsService.getForYouFeed,
};

export function usePosts(mode: FeedMode) {
  return useInfiniteQuery<Post[]>({
    queryKey: FEED_MODE_QUERY_KEY(mode),
    queryFn: ({ pageParam }) => fetchers[mode](pageParam as number, PAGE_SIZE),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => (lastPage.length === PAGE_SIZE ? allPages.length + 1 : undefined),
  });
}
