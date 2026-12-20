import { useQuery } from "@tanstack/react-query";
import { Truck } from "lucide-react";
import { fetchDrivers } from "./api";
import { DriversTable } from "./DriversTable";

export function App() {
  const { data, error, isFetching, refetch } = useQuery({
    queryKey: ["drivers"],
    queryFn: ({ signal }) => fetchDrivers(signal),
  });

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
      <p className="flex flex-1 items-center justify-center font-medium text-gray-500">
        No drivers found
      </p>
    );
  } else {
    content = <DriversTable drivers={data} />;
  }

  return (
    <div className="flex h-screen text-gray-900">
      <aside className="flex w-[76px] shrink-0 flex-col items-center gap-6 rounded-r-xl bg-gray-900 pt-8">
        <div className="flex size-8 items-center justify-center rounded-full bg-blue-600 text-sm font-extrabold text-white">
          HR
        </div>
        <a
          href="/"
          title="Drivers"
          className="flex size-12 items-center justify-center rounded-md bg-gray-700 text-white"
        >
          <Truck className="size-6" />
        </a>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[60px] shrink-0 items-center border-b border-gray-200 px-6.5">
          <h1 className="text-xl font-semibold">Drivers</h1>
        </header>
        <div className="flex min-h-0 flex-1 flex-col p-5">{content}</div>
      </main>
    </div>
  );
}
