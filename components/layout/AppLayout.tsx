import { Suspense } from "react";
import { Sidebar } from "@/components/layout/Sidebar";

type AppLayoutProps = {
  children: React.ReactNode;
};

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-[#f5f6fa]">
      <Suspense fallback={null}>
        <Sidebar />
      </Suspense>
      <main className="ml-64 min-h-screen">
        <header className="sticky top-0 z-10 h-[58px] border-b border-black/10 bg-[#080b10] px-7 text-white shadow-sm">
          <div className="grid h-full grid-cols-[1fr_auto_1fr] items-center">
            <button
              aria-label="Open menu"
              className="grid h-8 w-8 place-items-center rounded-md text-slate-300 transition hover:bg-white/10 hover:text-white"
              type="button"
            >
              =
            </button>
            <p className="text-xs font-extrabold">
              <span className="text-amber-400">CAMPUS</span> Portal
            </p>
            <div className="flex items-center justify-end gap-3">
              <button className="rounded-md border border-white/10 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-amber-300 hover:text-amber-300">
                Preview School
              </button>
              <div className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-[10px] font-bold text-amber-300">
                PR
              </div>
            </div>
          </div>
        </header>
        <div className="px-7 py-6">{children}</div>
      </main>
    </div>
  );
}
