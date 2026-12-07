import {useMutation, useQueryClient} from "@tanstack/react-query";
import {sendPoll} from "../api/pollsApi";

export function useCreatePoll() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: sendPoll,
    onSuccess: () => queryClient.invalidateQueries({queryKey: ["polls"]}),
  });

  return mutation;
}
