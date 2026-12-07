import {useQuery} from "@tanstack/react-query";
import {getPolls} from "../api/pollsApi";
import type {PollListItem} from "../types/poll.types";

export function usePolls(userId: string | undefined) {
  return useQuery<PollListItem[]>({
    queryKey: ["polls", userId],
    queryFn: getPolls,
    enabled: Boolean(userId),
  });
}
