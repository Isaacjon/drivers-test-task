import { Search } from "lucide-react";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function SearchInput({ value, onChange }: Props) {
  return (
    <div className="relative w-85">
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-500" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name or phone"
        className="h-10 w-full rounded-lg border border-gray-300 pr-3 pl-10 text-sm shadow-xs outline-none placeholder:text-gray-500 focus:border-blue-300 focus:ring-4 focus:ring-blue-100"
      />
    </div>
  );
}
