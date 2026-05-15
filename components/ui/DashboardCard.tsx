type DashboardCardProps = {
  title: string;
  children: React.ReactNode;
  className?: string;
};

export function DashboardCard({ title, children, className = "" }: DashboardCardProps) {
  return (
    <section className={`rounded-lg border border-slate-200 bg-white p-6 shadow-sm ${className}`}>
      <h2 className="text-lg font-semibold text-slate-950">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}
