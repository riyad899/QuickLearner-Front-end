import Navbar from "@/HomeComponents/Navbar/navbar";

export default function CommonLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main>{children}</main>
      <footer className="border-t border-white/10 bg-black/80">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 text-sm text-white/60 sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} AIEra</p>
          <p>Built with Next.js</p>
        </div>
      </footer>
    </div>
  );
}
