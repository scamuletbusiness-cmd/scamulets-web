import { AdminLayout } from "@/components/admin/admin-layout";
import { CrudTable } from "@/components/admin/crud-table";
import { listSupabaseTemples } from "@/lib/services/supabase-data-service";

export default async function AdminTemplesPage() {
  const temples = await listSupabaseTemples();
  const rows = temples.map((temple) => ({
    id: temple.id,
    name: temple.name,
    province: temple.province,
    description: temple.description,
  }));

  return (
    <AdminLayout title="Temples" description="Maintain temple records and lineage origins.">
      <CrudTable title="Temples" description="Temples and their locations are prepared for future database-backed management." columns={["Name", "Province", "Description"]} rows={rows} />
    </AdminLayout>
  );
}
