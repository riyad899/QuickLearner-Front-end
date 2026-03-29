export default function SignUpPage() {
  return (
    <section className="mx-auto flex min-h-screen w-full max-w-md items-center px-4">
      <div className="w-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl backdrop-blur">
        <h1 className="mb-2 text-2xl font-semibold">Create your account</h1>
        <p className="mb-6 text-sm text-white/60">No navbar and footer on this layout.</p>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full name"
            className="w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm outline-none focus:border-violet-400"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm outline-none focus:border-violet-400"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm outline-none focus:border-violet-400"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-violet-400 px-3 py-2 text-sm font-medium text-black transition hover:bg-violet-300"
          >
            Sign up
          </button>
        </form>
      </div>
    </section>
  );
}
