import { useDebounce } from "./useDebounce";
import { useUrlParams } from "./useUrlParams";

export function useDriverFilters() {
  const [params, updateParams] = useUrlParams();
  const search = params.get("search") ?? "";
  const status = params.get("status") ?? "";
  const sort = params.get("sort") ?? "";
  const order = params.get("order") ?? "";

  const debouncedSearch = useDebounce(search.trim(), 300);

  // asc -> desc -> default
  function toggleSort(key: string) {
    if (sort !== key) updateParams({ sort: key, order: "asc" });
    else if (order === "asc") updateParams({ order: "desc" });
    else updateParams({ sort: null, order: null });
  }

  return {
    search,
    status,
    sort,
    order,
    query: { search: debouncedSearch, status, sort, order },
    hasFilters: Boolean(search || status),
    setSearch: (value: string) => updateParams({ search: value }),
    setStatus: (value: string) => updateParams({ status: value }),
    clearFilters: () => updateParams({ search: null, status: null }),
    toggleSort,
  };
}
