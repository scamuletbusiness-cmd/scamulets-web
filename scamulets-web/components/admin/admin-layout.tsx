import Link from "next/link";
import { getAdminNavItems } from "@/lib/services/data-service";

type AdminLayoutProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export function AdminLayout({ title, description, children }: AdminLayoutProps) {
  const adminNavItems = getAdminNavItems();

  return (
    <div className="min-h-screen bg-[#030303] text-[#f7f0de]">
      <div className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <header className="rounded-[1.5rem] border border-[#c9a227]/30 bg-black/70 px-6 py-4 shadow-[0_0_40px_rgba(201,162,39,0.14)] backdrop-blur">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">SC.AMULETS Admin</p>
              <h1 className="mt-2 text-2xl font-semibold text-white">{title}</h1>
              <p className="mt-2 text-sm text-[#d9c79b]">{description}</p>
            </div>
            <Link href="/" className="rounded-full border border-[#c9a227]/40 px-4 py-2 text-sm text-[#d4af37] transition hover:bg-[#c9a227]/10">
              View Site
            </Link>
          </div>
        </header>

        <div className="mt-6 grid gap-6 lg:grid-cols-[220px_1fr]">
          <aside className="rounded-[1.5rem] border border-[#c9a227]/30 bg-[#0a0a0a] p-4">
            <nav className="space-y-2">
              {adminNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center rounded-[0.9rem] border border-transparent px-3 py-2 text-sm text-[#f7f0de]/80 transition hover:border-[#c9a227]/30 hover:bg-[#111111]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </aside>

          <main className="space-y-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
