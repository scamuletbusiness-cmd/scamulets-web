import { AdminLayout } from "@/components/admin/admin-layout";
import { CrudTable } from "@/components/admin/crud-table";
import { listSupabaseCategories } from "@/lib/services/supabase-data-service";

export default async function AdminCategoriesPage() {
  const categories = await listSupabaseCategories();
  const rows = categories.map((category) => ({
    id: category.id,
    name: category.name,
    description: category.description,
  }));

  return (
    <AdminLayout title="Categories" description="Organize the catalog taxonomy for products and collections.">
      <CrudTable title="Categories" description="Use categories to keep the product library structured and filterable." columns={["Name", "Description"]} rows={rows} />
    </AdminLayout>
  );
}
