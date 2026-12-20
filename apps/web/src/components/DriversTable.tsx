import { ArrowDown, ArrowUp, Check, ChevronsUpDown, Clock, X } from "lucide-react";
import type { ReactNode } from "react";
import type { Driver } from "../api";

const columns = [
  { key: "name", label: "Name" },
  { key: "phone", label: "Phone" },
  { key: "state", label: "State" },
  { key: "status", label: "Status" },
  { key: "hiredAt", label: "Hire date" },
];
const cell = "h-13 border-b border-gray-200 px-6";
const dash = <span className="text-gray-400">—</span>;

const statusStyles: Record<string, { icon: ReactNode; className: string }> = {
  active: {
    icon: <Check strokeWidth={3} className="size-3 text-green-500" />,
    className: "bg-green-50 text-green-700",
  },
  onboarding: {
    icon: <Clock strokeWidth={3} className="size-3 text-blue-500" />,
    className: "bg-blue-50 text-blue-700",
  },
  terminated: {
    icon: <X strokeWidth={3} className="size-3 text-gray-500" />,
    className: "bg-gray-100 text-gray-700",
  },
};

function StatusTag({ status }: { status: string }) {
  const { icon, className } = statusStyles[status] ?? {
    icon: null,
    className: "bg-amber-50 text-amber-700",
  };
  return (
    <span
      className={`inline-flex h-5.5 items-center gap-1 rounded-2xl px-2 text-xs font-medium capitalize ${className}`}
    >
      {icon}
      {status.replace("_", " ")}
    </span>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

interface Props {
  drivers?: Driver[];
  sort: string;
  order: string;
  onSort: (key: string) => void;
  dimmed: boolean;
}

// Without drivers it shows skeleton rows.
export function DriversTable({ drivers, sort, order, onSort, dimmed }: Props) {
  return (
    <div
      className={`min-h-0 overflow-auto rounded-md border border-gray-200 transition-opacity ${dimmed ? "opacity-50" : ""}`}
    >
      <table className="w-full table-fixed border-separate border-spacing-0 text-sm">
        <thead>
          <tr>
            {columns.map((column) => {
              const sorted = sort === column.key;
              const Icon = !sorted ? ChevronsUpDown : order === "desc" ? ArrowDown : ArrowUp;
              return (
                <th
                  key={column.key}
                  aria-sort={sorted ? (order === "desc" ? "descending" : "ascending") : undefined}
                  className="sticky top-0 h-11 border-b border-gray-200 bg-gray-50 px-6 text-left text-xs font-medium whitespace-nowrap text-gray-600"
                >
                  <button
                    onClick={() => onSort(column.key)}
                    className="flex items-center gap-1 hover:text-gray-900"
                  >
                    {column.label}
                    <Icon className={`size-3.5 ${sorted ? "text-gray-900" : "text-gray-400"}`} />
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody className="[&_tr:last-child_td]:border-b-0">
          {drivers
            ? drivers.map((driver) => (
                <tr key={driver.id} className="text-gray-600 hover:bg-gray-50">
                  <td className={`${cell} font-medium text-gray-900`}>
                    {`${driver.firstName} ${driver.lastName}`.trim() || dash}
                  </td>
                  <td className={`${cell} tabular-nums`}>{driver.phone ?? dash}</td>
                  <td className={cell}>{driver.state ?? dash}</td>
                  <td className={cell}>
                    <StatusTag status={driver.status} />
                  </td>
                  <td className={`${cell} tabular-nums`}>
                    {driver.hiredAt ? formatDate(driver.hiredAt) : dash}
                  </td>
                </tr>
              ))
            : Array.from({ length: 10 }, (_, i) => (
                <tr key={i}>
                  {columns.map((column) => (
                    <td key={column.key} className={cell}>
                      <div className="h-4 animate-pulse rounded bg-gray-100" />
                    </td>
                  ))}
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  );
}
