import { postsService } from "@/services/postsService";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { POST_DETAIL_QUERY_KEY } from "./usePost";

// Same cache strategy as useUpdatePostCaption: write the server's copy into the
// detail entry so the new chips show as the modal closes, then let the lists refetch.
export function useUpdatePostGenres() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ postId, genreIds }: { postId: number; genreIds: number[] }) =>
      postsService.updatePostGenres(postId, genreIds),
    onSuccess: (updated) => {
      queryClient.setQueryData(POST_DETAIL_QUERY_KEY(updated.id), updated);
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}
