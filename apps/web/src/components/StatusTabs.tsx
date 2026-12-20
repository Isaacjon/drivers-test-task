const tabs = [
  { value: "", label: "All" },
  { value: "active", label: "Active" },
  { value: "onboarding", label: "Onboarding" },
  { value: "terminated", label: "Terminated" },
];

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function StatusTabs({ value, onChange }: Props) {
  return (
    <div className="flex gap-1">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={`h-10 rounded-md px-3.5 font-medium ${
            value === tab.value ? "bg-blue-50 text-blue-700" : "text-gray-500 hover:text-gray-700"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
