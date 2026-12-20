import { useUrlParams } from "./useUrlParams";

export function useSelectedDriver() {
  const [params, updateParams] = useUrlParams();

  return {
    selectedId: params.get("driver") ?? "",
    select: (id: string) => updateParams({ driver: id }),
    close: () => updateParams({ driver: null }),
  };
}
