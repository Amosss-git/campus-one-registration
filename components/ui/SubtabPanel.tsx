type SubtabPanelProps = {
  parent: string;
  active: string;
  description: string;
};

export function SubtabPanel({ parent, active, description }: SubtabPanelProps) {
  return (
    <section className="rounded-lg border border-amber-200 bg-amber-50 px-5 py-4">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-700">
        Selected subtab
      </p>
      <h2 className="mt-2 text-xl font-semibold text-slate-950">
        {parent} / {active}
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{description}</p>
    </section>
  );
}
