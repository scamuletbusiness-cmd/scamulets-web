import { navigationLinks } from "@/lib/content";

export function SiteNav() {
  return (
    <header className="rounded-full border border-[#c9a227]/40 bg-black/70 px-4 py-3 shadow-[0_0_40px_rgba(201,162,39,0.15)] backdrop-blur">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9a227]/60 bg-[#1b1407] text-sm font-semibold tracking-[0.25em] text-[#d4af37]">
            S
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">SC.AMULETS</p>
            <p className="text-xs text-[#d9c79b]">ศิลปะแห่งอัญมณีระดับพรีเมียม</p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-3 text-sm text-[#f7f0de]/80">
          {navigationLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-[#d4af37]">
              {link.label}
            </a>
          ))}
          <div className="ml-2 flex items-center gap-2 rounded-full border border-[#c9a227]/40 bg-[#111111]/80 px-2 py-1 text-xs text-[#d4af37]">
            <span className="rounded-full bg-[#d4af37]/20 px-2 py-1">TH</span>
            <span className="px-2 py-1 text-[#f7f0de]/70">EN</span>
            <span className="px-2 py-1 text-[#f7f0de]/70">CN</span>
          </div>
        </nav>
      </div>
    </header>
  );
}
