import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getIngredients, createIngredient, updateIngredient, deleteIngredient } from "../services/ingredients.service";
import type { CreateIngredientData, UpdateIngredientData } from "../services/ingredients.service";

export const useIngredients = () => {
  return useQuery({
    queryKey: ["ingredients"],
    queryFn: getIngredients,
  });
};

export const useCreateIngredient = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateIngredientData) => createIngredient(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["ingredients"] }),
  });
};

export const useUpdateIngredient = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateIngredientData }) => updateIngredient(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["ingredients"] }),
  });
};

export const useDeleteIngredient = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteIngredient(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["ingredients"] }),
  });
};
