export default function DashboardPage() {
  return (
    <div className="w-full max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl">
      <p className="mb-2 text-xs uppercase tracking-[0.2em] text-violet-300">Dashboard Content</p>
      <h2 className="mb-3 text-3xl font-semibold">Welcome back 👋</h2>
      <p className="text-sm text-white/65">
        This middle content area is rendered inside the dashboard layout.
      </p>
    </div>
  );
}
