const statuses = ["", "active", "onboarding", "terminated"];

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function StatusTabs({ value, onChange }: Props) {
  return (
    <div className="flex gap-1">
      {statuses.map((status) => (
        <button
          key={status}
          onClick={() => onChange(status)}
          className={`h-10 rounded-md px-3.5 font-medium capitalize ${
            value === status ? "bg-blue-50 text-blue-700" : "text-gray-500 hover:text-gray-700"
          }`}
        >
          {status || "all"}
        </button>
      ))}
    </div>
  );
}
