import { AdminLayout } from "@/components/admin/admin-layout";
import { CrudTable } from "@/components/admin/crud-table";
import { listSupabaseMasters } from "@/lib/services/supabase-data-service";

export default async function AdminMonksPage() {
  const monks = await listSupabaseMasters();
  const rows = monks.map((monk) => ({
    id: monk.id,
    name: monk.name,
    temple: monk.temple,
    specialty: monk.specialty,
  }));

  return (
    <AdminLayout title="Monks" description="Manage spiritual figures and their acknowledged specialties.">
      <CrudTable title="Monks" description="Monk records are ready to expand with richer profile data." columns={["Name", "Temple", "Specialty"]} rows={rows} />
    </AdminLayout>
  );
}
