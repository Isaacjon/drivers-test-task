import { Check, Clock, X, type LucideIcon } from "lucide-react";

const styles: Record<string, { Icon: LucideIcon; tag: string; icon: string }> = {
  active: { Icon: Check, tag: "bg-green-50 text-green-700", icon: "text-green-500" },
  onboarding: { Icon: Clock, tag: "bg-blue-50 text-blue-700", icon: "text-blue-500" },
  terminated: { Icon: X, tag: "bg-gray-100 text-gray-700", icon: "text-gray-500" },
};

export function StatusTag({ status }: { status: string }) {
  const style = styles[status];
  return (
    <span
      className={`inline-flex h-5.5 items-center gap-1 rounded-2xl px-2 text-xs font-medium capitalize ${style?.tag ?? "bg-amber-50 text-amber-700"}`}
    >
      {style && <style.Icon strokeWidth={3} className={`size-3 ${style.icon}`} />}
      {status.replace("_", " ")}
    </span>
  );
}
