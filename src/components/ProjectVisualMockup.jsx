import {
  ShoppingBag,
  Zap,
  UtensilsCrossed,
  Truck,
  Smartphone,
  ShieldCheck,
  MapPin,
  Star,
  CheckCircle2,
} from 'lucide-react';

export default function ProjectVisualMockup({ project, variant = 'overview' }) {
  const { mockupType, title, subtitle, planetColor, planetAccent } = project;

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#080b1a] p-4 text-white">
      {/* Background radial accent */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-30 blur-3xl"
        style={{ background: planetColor }}
      />
      <div
        className="pointer-events-none absolute -bottom-12 -left-12 h-36 w-36 rounded-full opacity-25 blur-3xl"
        style={{ background: planetAccent }}
      />

      {/* Window top bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="font-mono text-[10px] text-slate-400">
          {project.planetName.toLowerCase()} // {variant}
        </span>
      </div>

      {/* Product-specific mockup body */}
      <div className="relative z-10 my-3 flex-1">
        {mockupType === 'ecommerce' && (
          <div className="grid h-full grid-cols-3 gap-2.5">
            <div className="col-span-2 flex flex-col justify-between rounded-xl border border-white/10 bg-white/5 p-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300">
                  <ShoppingBag className="h-3.5 w-3.5" /> Palzora Store
                </span>
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[9px] text-emerald-300">
                  .NET Auth Active
                </span>
              </div>
              <div className="my-2 grid grid-cols-2 gap-2">
                {['Audio Studio Pro', 'Mechanical Dock'].map((item, i) => (
                  <div
                    key={item}
                    className="rounded-lg border border-white/10 bg-black/30 p-2"
                  >
                    <div
                      className="mb-1.5 h-8 rounded-md"
                      style={{
                        background:
                          i === 0
                            ? 'linear-gradient(135deg,#7c3aed,#22d3ee)'
                            : 'linear-gradient(135deg,#4f46e5,#f472b6)',
                      }}
                    />
                    <p className="truncate text-[10px] font-medium">{item}</p>
                    <p className="font-mono text-[9px] text-cyan-300">In Stock</p>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-300">
                <span>Order Pipeline</span>
                <span className="font-mono text-cyan-300">API 200 OK</span>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/5 p-3">
              <ShieldCheck className="h-4 w-4 text-cyan-300" />
              <div>
                <p className="text-[10px] text-slate-400">Cart Summary</p>
                <p className="font-display text-sm font-bold text-white">3 Items</p>
              </div>
              <div className="rounded-lg bg-violet-600/80 py-1.5 text-center text-[10px] font-semibold">
                Checkout →
              </div>
            </div>
          </div>
        )}

        {mockupType === 'quickcommerce' && (
          <div className="flex h-full flex-col justify-between gap-2.5">
            <div className="flex items-center justify-between rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-3 py-2">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-cyan-300" />
                <span className="text-xs font-semibold">Quickzey Express</span>
              </div>
              <span className="font-mono text-[10px] text-cyan-300">ETA 10 MINS</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['Fresh Mart', 'Snacks', 'Daily Care'].map((cat) => (
                <div
                  key={cat}
                  className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-center"
                >
                  <div className="mx-auto mb-1.5 h-6 w-6 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500" />
                  <p className="text-[10px] font-medium text-slate-200">{cat}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-[10px]">
              <span className="text-slate-300">Angular Live Cart Sync</span>
              <span className="font-mono text-emerald-300">● Connected</span>
            </div>
          </div>
        )}

        {mockupType === 'restaurant' && (
          <div className="flex h-full flex-col justify-between gap-2.5">
            <div className="flex items-center justify-between rounded-xl border border-pink-400/25 bg-pink-500/10 px-3 py-2">
              <div className="flex items-center gap-2">
                <UtensilsCrossed className="h-4 w-4 text-pink-300" />
                <span className="text-xs font-semibold">Rasoraa Kitchen</span>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] text-amber-300">
                <Star className="h-3 w-3 fill-amber-300" /> 4.9
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { dish: 'Signature Bowl', tag: 'Chef Special' },
                { dish: 'Artisan Platter', tag: 'Trending' },
              ].map((item) => (
                <div
                  key={item.dish}
                  className="rounded-xl border border-white/10 bg-white/5 p-2.5"
                >
                  <span className="rounded bg-pink-500/20 px-1.5 py-0.5 text-[9px] text-pink-300">
                    {item.tag}
                  </span>
                  <p className="mt-1.5 text-xs font-semibold">{item.dish}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-slate-400">+ Add to Cart</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-1.5 text-[10px] text-slate-300">
              <span>React Responsive UI</span>
              <span className="text-pink-300">Auth &amp; Orders Ready</span>
            </div>
          </div>
        )}

        {mockupType === 'logistics' && (
          <div className="flex h-full flex-col justify-between gap-2.5">
            <div className="flex items-center justify-between rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-3 py-2">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-emerald-300" />
                <span className="text-xs font-semibold">Express Dispatch</span>
              </div>
              <span className="font-mono text-[10px] text-emerald-300">DJANGO ORM</span>
            </div>
            <div className="space-y-1.5 rounded-xl border border-white/10 bg-white/5 p-3">
              {[
                { step: 'Pickup Confirmed', done: true },
                { step: 'In Transit — Hub Ahmedabad', done: true },
                { step: 'Out for Delivery', done: false },
              ].map((s) => (
                <div key={s.step} className="flex items-center justify-between text-[10px]">
                  <span className="flex items-center gap-1.5">
                    {s.done ? (
                      <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                    ) : (
                      <MapPin className="h-3 w-3 text-cyan-400" />
                    )}
                    {s.step}
                  </span>
                  <span className="font-mono text-[9px] text-slate-400">
                    {s.done ? 'SYNCED' : 'LIVE'}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>Booking &amp; Tracking Portal</span>
              <span className="font-mono text-cyan-300">MySQL Persisted</span>
            </div>
          </div>
        )}

        {mockupType === 'mobile' && (
          <div className="flex h-full items-center justify-center gap-4">
            <div className="flex h-full w-36 flex-col justify-between rounded-2xl border-2 border-amber-400/40 bg-[#0d1126] p-2.5 shadow-xl">
              <div className="mx-auto h-1 w-10 rounded-full bg-white/20" />
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-amber-300">
                  <Smartphone className="h-3 w-3" /> Palzora Mobile
                </div>
                <div className="h-10 rounded-lg bg-gradient-to-r from-amber-500/40 to-pink-500/40 p-1.5">
                  <p className="text-[9px] font-medium">Flash Collection</p>
                </div>
                <div className="grid grid-cols-2 gap-1">
                  <div className="h-7 rounded bg-white/10" />
                  <div className="h-7 rounded bg-white/10" />
                </div>
              </div>
              <div className="rounded-md bg-amber-500/80 py-1 text-center text-[9px] font-bold text-slate-950">
                Cart Sync
              </div>
            </div>
            <div className="hidden flex-1 space-y-2 sm:block">
              <p className="text-xs font-semibold text-white">Android Native Client</p>
              <p className="text-[11px] leading-relaxed text-slate-400">
                Java-powered mobile commerce synced with Palzora REST APIs for seamless auth and order tracking.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom caption */}
      <div className="relative z-10 flex items-center justify-between text-[11px] text-slate-400">
        <span className="truncate font-medium text-slate-200">{title}</span>
        <span className="shrink-0 font-mono text-[10px] text-cyan-300">{subtitle}</span>
      </div>
    </div>
  );
}
