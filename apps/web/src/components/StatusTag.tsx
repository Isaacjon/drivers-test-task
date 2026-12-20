import { Check, Clock, X } from "lucide-react";
import type { ReactNode } from "react";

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

export function StatusTag({ status }: { status: string }) {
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
