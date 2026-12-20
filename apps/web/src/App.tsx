import { useDrivers } from "./api";
import { DriversTable } from "./components/DriversTable";
import { Layout } from "./components/Layout";
import { SearchInput } from "./components/SearchInput";
import { StatusTabs } from "./components/StatusTabs";
import { useDriverFilters } from "./hooks/useDriverFilters";

export function App() {
  const filters = useDriverFilters();
  const { data, error, isFetching, isPlaceholderData, refetch } = useDrivers(filters.query);

  let content;
  if (error) {
    content = (
      <div className="flex flex-1 flex-col items-center justify-center gap-4">
        <p className="text-red-600">Couldn't load drivers: {error.message}</p>
        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="h-9 rounded-lg border border-gray-300 px-3.5 text-sm font-semibold text-gray-700 shadow-xs hover:bg-gray-50 disabled:opacity-50"
        >
          Try again
        </button>
      </div>
    );
  } else if (data?.length === 0) {
    content = (
      <div className="flex flex-1 flex-col items-center justify-center gap-4">
        <p className="font-medium text-gray-500">No drivers found</p>
        {filters.hasFilters && (
          <button
            onClick={filters.clearFilters}
            className="text-sm font-semibold text-blue-700 hover:text-blue-800"
          >
            Clear filters
          </button>
        )}
      </div>
    );
  } else {
    content = (
      <DriversTable
        drivers={data}
        sort={filters.sort}
        order={filters.order}
        onSort={filters.toggleSort}
        dimmed={isPlaceholderData}
      />
    );
  }

  return (
    <Layout title="Drivers">
      <StatusTabs value={filters.status} onChange={filters.setStatus} />
      <div className="flex items-center justify-between">
        <SearchInput value={filters.search} onChange={filters.setSearch} />
        {data && <span className="text-sm text-gray-500">{data.length} found</span>}
      </div>
      {content}
    </Layout>
  );
}
