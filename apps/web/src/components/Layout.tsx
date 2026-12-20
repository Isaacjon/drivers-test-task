import { Truck } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  title: string;
  children: ReactNode;
}

export function Layout({ title, children }: Props) {
  return (
    <div className="flex h-screen text-gray-900">
      <aside className="flex w-[76px] shrink-0 flex-col items-center gap-6 rounded-r-2xl bg-gray-900 pt-8">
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
          <h1 className="text-xl font-semibold">{title}</h1>
        </header>
        <div className="flex min-h-0 flex-1 flex-col gap-5 p-5">{children}</div>
      </main>
    </div>
  );
}
