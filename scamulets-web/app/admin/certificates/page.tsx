import { AdminLayout } from "@/components/admin/admin-layout";
import { CrudTable } from "@/components/admin/crud-table";
import { listSupabaseCertificates } from "@/lib/services/supabase-data-service";

export default async function AdminCertificatesPage() {
  const certificates = await listSupabaseCertificates();
  const rows = certificates.map((certificate) => ({
    id: certificate.id,
    serial: certificate.serialNumber,
    owner: certificate.ownerName,
    issued: certificate.issuedAt,
    status: certificate.status,
  }));

  return (
    <AdminLayout title="Certificates" description="Review certificate records, issuance state, and authenticity status.">
      <CrudTable
        title="Certificates"
        description="Certificates are linked to the product catalog and can later be connected to a persistent backend."
        columns={["Serial", "Owner", "Issued", "Status"]}
        rows={rows}
      />
    </AdminLayout>
  );
}
