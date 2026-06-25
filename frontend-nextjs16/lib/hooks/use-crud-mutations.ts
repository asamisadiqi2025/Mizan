import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

interface MutationMessages {
  success: string;
  error: string;
}

export function useCreateCrud<TForm>(
  mutationFn: (data: TForm) => Promise<unknown>,
  queryKey: unknown[],
  messages: MutationMessages
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => {
      toast.success(messages.success);
      queryClient.invalidateQueries({ queryKey });
    },
    onError: () => {
      toast.error(messages.error);
    },
  });
}

export function useUpdateCrud<TForm>(
  mutationFn: (args: { id: string; data: TForm }) => Promise<unknown>,
  queryKey: unknown[],
  messages: MutationMessages
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => {
      toast.success(messages.success);
      queryClient.invalidateQueries({ queryKey });
    },
    onError: () => {
      toast.error(messages.error);
    },
  });
}

export function useDeleteCrud(
  mutationFn: (id: string) => Promise<unknown>,
  queryKey: unknown[],
  messages: MutationMessages
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => {
      toast.success(messages.success);
      queryClient.invalidateQueries({ queryKey });
    },
    onError: () => {
      toast.error(messages.error);
    },
  });
}
