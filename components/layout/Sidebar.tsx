"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { navItems } from "@/components/dashboard/data";

export function Sidebar() {
  const pathname = usePathname();
  const activeTab = useSearchParams().get("tab");
  const [openItems, setOpenItems] = useState<string[]>(() =>
    navItems.filter((item) => item.children).map((item) => item.href),
  );

  function toggleItem(href: string) {
    setOpenItems((current) =>
      current.includes(href) ? current.filter((item) => item !== href) : [...current, href],
    );
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-20 w-64 bg-black text-white">
      <div className="flex h-full flex-col">
        <div className="flex h-[58px] items-center justify-between border-b border-white/10 px-5">
          <div>
            <p className="text-sm font-extrabold">
              <span className="text-amber-400">CAMPUS</span> Portal
            </p>
            <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-slate-500">
              Registration
            </p>
          </div>
          <button
            aria-label="Collapse sidebar"
            className="grid h-8 w-8 place-items-center rounded-md text-slate-400 transition hover:bg-white/10 hover:text-white"
            type="button"
          >
            x
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <p className="px-3 pb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            menu
          </p>
          <div className="space-y-1">
            {navItems.map((item) => {
              const active = pathname === item.href;
              const expanded = openItems.includes(item.href);
              const hasChildren = Boolean(item.children?.length);

              return (
                <div key={item.href}>
                  <div
                    className={`group flex h-10 items-center rounded-full transition ${
                      active ? "bg-amber-400 text-black" : "text-slate-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Link className="flex min-w-0 flex-1 items-center gap-3 px-3" href={item.href}>
                      <span
                        className={`grid h-6 w-6 shrink-0 place-items-center rounded text-[10px] font-bold ${
                          active ? "bg-black text-amber-300" : "bg-white/10 text-slate-300"
                        }`}
                      >
                        {item.marker}
                      </span>
                      <span className="truncate text-xs font-semibold">{item.label}</span>
                    </Link>
                    {hasChildren ? (
                      <button
                        aria-label={`Toggle ${item.label} subtabs`}
                        className="mr-2 grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm transition hover:bg-black/10"
                        onClick={() => toggleItem(item.href)}
                        type="button"
                      >
                        {expanded ? "-" : "+"}
                      </button>
                    ) : null}
                  </div>
                  {hasChildren && expanded ? (
                    <div className="ml-10 mt-1 space-y-1 border-l border-white/10 pl-3">
                      {item.children?.map((child) => (
                        <Link
                          key={child.tab}
                          className={`block rounded-md px-3 py-2 text-[11px] font-medium transition ${
                            pathname === item.href && activeTab === child.tab
                              ? "bg-white/10 text-amber-300"
                              : "text-slate-500 hover:bg-white/5 hover:text-slate-300"
                          }`}
                          href={`${item.href}?tab=${child.tab}`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </nav>

        <div className="border-t border-white/10 p-3">
          <div className="space-y-1">
            {["Help", "Settings"].map((item) => (
              <button
                key={item}
                className="flex h-9 w-full items-center gap-3 rounded-md px-3 text-left text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
                type="button"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/10 text-[10px]">
                  {item.slice(0, 2).toUpperCase()}
                </span>
                {item}
              </button>
            ))}
            <Link
              className="flex h-9 w-full items-center gap-3 rounded-md px-3 text-left text-xs font-medium text-red-300 transition hover:bg-red-500/10 hover:text-red-200"
              href="/"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white/10 text-[10px]">
                LO
              </span>
              Log Out
            </Link>
          </div>
          <div className="mt-4 rounded-md border border-white/10 bg-white/[0.03] p-3">
            <p className="text-xs font-semibold">Demo Institute</p>
            <p className="mt-1 text-[11px] leading-5 text-slate-500">
              Subdomain setup workspace.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
