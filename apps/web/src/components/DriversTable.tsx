import { ArrowDown, ArrowUp, ChevronsUpDown, TriangleAlert } from "lucide-react";
import type { Driver } from "../api";
import { dash, formatDate, fullName } from "../format";
import { StatusTag } from "./StatusTag";

const columns = [
  { key: "name", label: "Name", width: "28%" },
  { key: "phone", label: "Phone", width: "20%" },
  { key: "state", label: "State", width: "12%" },
  { key: "status", label: "Status", width: "20%" },
  { key: "hiredAt", label: "Hire date", width: "20%" },
];
const cell = "h-13 border-b border-gray-200 px-6";
interface Props {
  drivers?: Driver[];
  sort: string;
  order: string;
  onSort: (key: string) => void;
  dimmed: boolean;
  selectedId: string;
  onSelect: (id: string) => void;
}

// Without drivers it shows skeleton rows.
export function DriversTable({
  drivers,
  sort,
  order,
  onSort,
  dimmed,
  selectedId,
  onSelect,
}: Props) {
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
                  style={{ width: column.width }}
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
                <tr
                  key={driver.id}
                  tabIndex={0}
                  onClick={() => onSelect(driver.id)}
                  onKeyDown={(e) => e.key === "Enter" && onSelect(driver.id)}
                  className={`cursor-pointer text-gray-600 ${
                    driver.id === selectedId ? "bg-blue-50" : "hover:bg-gray-50"
                  }`}
                >
                  <td className={`${cell} font-medium text-gray-900`}>
                    <div className="flex items-center gap-1.5">
                      {fullName(driver) || dash}
                      {driver.issues.length > 0 && (
                        <span title={driver.issues.join("\n")}>
                          <TriangleAlert className="size-4 text-amber-500" />
                        </span>
                      )}
                    </div>
                  </td>
                  <td className={`${cell} whitespace-nowrap tabular-nums`}>
                    {driver.phone ?? dash}
                  </td>
                  <td className={cell}>{driver.state ?? dash}</td>
                  <td className={cell}>
                    <StatusTag status={driver.status} />
                  </td>
                  <td className={`${cell} whitespace-nowrap tabular-nums`}>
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
