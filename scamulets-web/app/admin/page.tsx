import Link from "next/link";
import { AdminLayout } from "@/components/admin/admin-layout";
import { getAdminSummaries } from "@/lib/services/data-service";

export default function AdminDashboardPage() {
  const adminSummaries = getAdminSummaries();

  return (
    <AdminLayout title="Dashboard" description="Overview of the SC.AMULETS admin platform.">
      <section className="rounded-[1.5rem] border border-[#c9a227]/30 bg-[#050505]/95 p-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {adminSummaries.map((item) => (
            <div key={item.label} className="rounded-[1.1rem] border border-[#c9a227]/20 bg-[#111111] p-4">
              <p className="text-sm text-[#d4af37]">{item.label}</p>
              <p className="mt-3 text-3xl font-semibold text-white">{item.value}</p>
              <p className="mt-2 text-sm text-[#d9c79b]">{item.hint}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[1.5rem] border border-[#c9a227]/30 bg-[#050505]/95 p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">Quick Access</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Jump to key admin sections</h2>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Link href="/admin/products" className="rounded-[1.1rem] border border-[#c9a227]/20 bg-[#111111] p-4 text-[#f7f0de] transition hover:border-[#d4af37]/50">
            <p className="text-[#d4af37]">Products</p>
            <p className="mt-2 text-sm text-[#d9c79b]">Create and manage premium catalog items with image and certificate support.</p>
          </Link>
          <Link href="/admin/certificates" className="rounded-[1.1rem] border border-[#c9a227]/20 bg-[#111111] p-4 text-[#f7f0de] transition hover:border-[#d4af37]/50">
            <p className="text-[#d4af37]">Certificates</p>
            <p className="mt-2 text-sm text-[#d9c79b]">Review certification data, issuance state, and authenticity records.</p>
          </Link>
          <Link href="/admin/articles" className="rounded-[1.1rem] border border-[#c9a227]/20 bg-[#111111] p-4 text-[#f7f0de] transition hover:border-[#d4af37]/50">
            <p className="text-[#d4af37]">Articles</p>
            <p className="mt-2 text-sm text-[#d9c79b]">Publish editorial stories that support the brand and trust experience.</p>
          </Link>
          <Link href="/admin/members" className="rounded-[1.1rem] border border-[#c9a227]/20 bg-[#111111] p-4 text-[#f7f0de] transition hover:border-[#d4af37]/50">
            <p className="text-[#d4af37]">Members</p>
            <p className="mt-2 text-sm text-[#d9c79b]">Manage member accounts, sellers, and access roles.</p>
          </Link>
        </div>
      </section>
    </AdminLayout>
  );
}
