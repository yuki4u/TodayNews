export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/hero-bg.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF5C35]">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3 8L7 4L11 8L7 12L3 8Z"
                    fill="white"
                    fillOpacity="0.9"
                  />
                </svg>
              </div>
              <span className="text-lg font-semibold tracking-tight text-white">
                Card
              </span>
            </div>

            <nav className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
              {["Home", "Features", "Pricing", "Blog", "Contact"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="transition-colors hover:text-white"
                >
                  {item}
                </a>
              ))}
            </nav>

            <button className="rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black transition-colors hover:bg-zinc-200">
              Create Free Account
            </button>
          </header>

          <main className="mx-auto max-w-4xl px-6 pt-16 pb-24 text-center">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-1 py-1 pr-4 text-sm shadow-sm backdrop-blur-sm">
              <span className="rounded-full bg-[#FF5C35] px-3 py-1 text-xs font-medium text-white">
                New
              </span>
              <span className="text-zinc-300">
                Latest integration just arrived
              </span>
            </div>

            <h1 className="text-5xl font-bold leading-[1.1] tracking-tight text-white drop-shadow-lg sm:text-6xl md:text-7xl">
              Card News
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-zinc-300">
              Let AI take your sales to the next level. Automate lead generation,
              customer management, and reporting—all in one place.
            </p>

            <button className="mt-10 rounded-xl bg-white px-8 py-4 text-base font-medium text-black transition-colors hover:bg-zinc-200">
              Get 14 Days Free Trial
            </button>

            <p className="mt-4 text-sm text-zinc-400">No Credit Card Required</p>
          </main>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]">
          <div className="flex border-b border-zinc-800">
            <div className="hidden w-52 shrink-0 border-r border-zinc-800 bg-zinc-950 p-4 md:block">
              <div className="mb-6 flex items-center gap-2 px-2">
                <div className="h-6 w-6 rounded-md bg-[#FF5C35]" />
                <span className="text-sm font-semibold text-white">Card</span>
              </div>
              <div className="space-y-1">
                {[
                  { label: "Dashboard", active: true },
                  { label: "Analytics", active: false },
                  { label: "Customers", active: false },
                  { label: "Reports", active: false },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`rounded-lg px-3 py-2 text-sm ${
                      item.active
                        ? "bg-zinc-800 font-medium text-white shadow-sm"
                        : "text-zinc-400"
                    }`}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 p-6 md:p-8">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">Analytics</h2>
                <div className="h-8 w-8 rounded-full bg-zinc-800" />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: "Total Revenue", value: "$45,231", change: "+20.1%" },
                  { label: "Active Users", value: "2,350", change: "+12.5%" },
                  { label: "Conversion", value: "3.2%", change: "+4.3%" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4"
                  >
                    <p className="text-xs text-zinc-400">{stat.label}</p>
                    <p className="mt-1 text-2xl font-bold text-white">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-emerald-400">
                      {stat.change}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4">
                  <p className="mb-3 text-sm font-medium text-white">
                    Monthly Growth
                  </p>
                  <div className="flex h-24 items-end gap-2">
                    {[40, 55, 45, 70, 60, 85, 75].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-[#FF5C35] to-orange-300"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4">
                  <p className="mb-3 text-sm font-medium text-white">
                    Performance
                  </p>
                  <div className="space-y-3">
                    {[
                      { label: "Sales", pct: 78, color: "bg-violet-500" },
                      { label: "Marketing", pct: 62, color: "bg-[#FF5C35]" },
                      { label: "Support", pct: 91, color: "bg-blue-400" },
                    ].map((bar) => (
                      <div key={bar.label}>
                        <div className="mb-1 flex justify-between text-xs">
                          <span className="text-zinc-400">{bar.label}</span>
                          <span className="font-medium text-white">
                            {bar.pct}%
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                          <div
                            className={`h-full rounded-full ${bar.color}`}
                            style={{ width: `${bar.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
