import { X } from "lucide-react";
import { Fragment, useEffect, type ReactNode } from "react";
import { useDriver, type Driver } from "../api";
import { dash, formatDate, fullName } from "../format";
import { StatusTag } from "./StatusTag";

interface Props {
  id: string;
  initial?: Driver;
  onClose: () => void;
}

export function DriverPanel({ id, initial, onClose }: Props) {
  const { data: driver, error } = useDriver(id, initial);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  let content;
  if (error) content = <p className="text-red-600">{error.message}</p>;
  else if (!driver) content = <p className="text-gray-500">Loading…</p>;
  else content = <DriverDetails driver={driver} />;

  // `starting:` sets where the CSS transition starts when the element appears,
  // so the panel slides in and the backdrop fades in without any JS.
  return (
    <div role="dialog" aria-modal="true" aria-label="Driver details" className="fixed inset-0 z-10">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-gray-900/40 transition-opacity duration-300 starting:opacity-0"
      />
      <aside className="absolute inset-y-0 right-0 flex w-105 max-w-full flex-col rounded-l-2xl bg-white shadow-xl transition-transform duration-300 ease-out starting:translate-x-full">
        <header className="flex h-[60px] shrink-0 items-center gap-3 border-b border-gray-200 px-5">
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex size-9 items-center justify-center rounded-lg border border-gray-300 text-gray-700 shadow-xs hover:bg-gray-50"
          >
            <X className="size-4" />
          </button>
          <h2 className="text-lg font-semibold">Driver details</h2>
        </header>
        <div className="flex-1 overflow-auto p-5">{content}</div>
      </aside>
    </div>
  );
}

function DriverDetails({ driver }: { driver: Driver }) {
  const years = driver.yearsExperience;
  const fields: [string, ReactNode][] = [
    ["ID", driver.id],
    ["Phone", driver.phone],
    ["Email", driver.email],
    ["State", driver.state],
    ["Hire date", driver.hiredAt && formatDate(driver.hiredAt)],
    ["Truck", driver.truckNumber],
    ["Experience", years !== null && `${years} ${years === 1 ? "year" : "years"}`],
    ["CDL expires", driver.cdlExpiresAt && formatDate(driver.cdlExpiresAt)],
    ["Notes", driver.notes],
    [
      "Issues",
      driver.issues.length > 0 && (
        <ul className="space-y-1 text-amber-700">
          {driver.issues.map((issue) => (
            <li key={issue}>{issue}</li>
          ))}
        </ul>
      ),
    ],
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xl font-semibold">{fullName(driver) || dash}</p>
        <div className="mt-2">
          <StatusTag status={driver.status} />
        </div>
      </div>

      <dl className="grid grid-cols-[120px_1fr] gap-x-4 gap-y-3 text-sm">
        {fields.map(([label, value]) => (
          <Fragment key={label}>
            <dt className="font-medium text-gray-900">{label}</dt>
            <dd className="wrap-break-word text-gray-600">{value || dash}</dd>
          </Fragment>
        ))}
      </dl>
    </div>
  );
}
