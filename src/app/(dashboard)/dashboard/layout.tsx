import Link from "next/link";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-[260px_1fr]">
        <aside className="border-r border-white/10 bg-black/60 p-5">
          <h2 className="mb-6 text-lg font-semibold">Dashboard</h2>
          <nav className="space-y-2 text-sm text-white/75">
            <Link href="/dashboard" className="block rounded-md px-3 py-2 hover:bg-white/10">
              Overview
            </Link>
            <button className="block w-full rounded-md px-3 py-2 text-left hover:bg-white/10">
              Analytics
            </button>
            <button className="block w-full rounded-md px-3 py-2 text-left hover:bg-white/10">
              Settings
            </button>
          </nav>
        </aside>

        <section className="flex min-w-0 flex-col">
          <header className="flex h-16 items-center justify-between border-b border-white/10 bg-black/50 px-4 backdrop-blur sm:px-6">
            <h1 className="text-sm font-medium tracking-wide text-white/85">Dashboard Navbar</h1>
            <Link href="/" className="text-sm text-violet-300 hover:text-violet-200">
              Back to Home
            </Link>
          </header>

          <main className="flex flex-1 items-center justify-center p-6">{children}</main>
        </section>
      </div>
    </div>
  );
}
