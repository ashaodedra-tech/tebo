import { useQuery } from "@tanstack/react-query";
import { ModuleService } from "src/api/services/module.service";

export const useModules = () => {
  return useQuery({
    queryKey: ["modules"],
    queryFn: async () => {
      const res = await ModuleService.getAll();
      return res.data ?? [];
    },
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
  });
};













