import { AdminLayout } from "@/components/admin/admin-layout";
import { ProductForm } from "@/components/admin/product-form";
import { CrudTable } from "@/components/admin/crud-table";
import { deleteProductAction } from "@/lib/services/admin-actions";
import { listSupabaseProducts } from "@/lib/services/supabase-data-service";

type AdminProductsPageProps = {
  searchParams?: Promise<{ editId?: string | string[] | undefined }>;
};

export default async function AdminProductsPage({ searchParams }: AdminProductsPageProps) {
  const resolvedParams = await searchParams;
  const editId = Array.isArray(resolvedParams?.editId) ? resolvedParams.editId[0] : resolvedParams?.editId;
  const products = await listSupabaseProducts();
  const editingProduct = editId ? products.find((product) => product.id === editId) : undefined;
  const rows = products.map((product) => ({
    id: product.id,
    name: product.name,
    certificate: product.certificateNumber,
    status: product.status,
    price: product.price,
  }));

  return (
    <AdminLayout title="Products" description="Manage product catalog entries, certifications, pricing, and images.">
      <ProductForm initialValues={editingProduct} />
      <CrudTable
        title="Product Catalog"
        description="View and maintain the current catalog with supabase-backed product records."
        columns={["Name", "Certificate", "Status", "Price"]}
        rows={rows}
        editHref={(id) => `/admin/products?editId=${id}`}
        deleteAction={deleteProductAction}
      />
    </AdminLayout>
  );
}
