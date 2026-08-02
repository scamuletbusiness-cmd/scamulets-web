import { AdminLayout } from "@/components/admin/admin-layout";
import { CrudTable } from "@/components/admin/crud-table";
import { getArticles } from "@/lib/services/data-service";

export default function AdminArticlesPage() {
  const articles = getArticles();
  const rows = articles.map((article) => ({
    id: article.id,
    title: article.title,
    author: article.author,
    category: article.category,
  }));

  return (
    <AdminLayout title="Articles" description="Create and manage editorial content to support the brand story.">
      <CrudTable title="Articles" description="Articles are prepared for future publishing workflows and rich media support." columns={["Title", "Author", "Category"]} rows={rows} />
    </AdminLayout>
  );
}
