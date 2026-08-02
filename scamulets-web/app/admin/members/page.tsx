import { AdminLayout } from "@/components/admin/admin-layout";
import { CrudTable } from "@/components/admin/crud-table";
import { getMembers } from "@/lib/services/data-service";

export default function AdminMembersPage() {
  const members = getMembers();
  const rows = members.map((member) => ({
    id: member.id,
    email: member.email,
    role: member.role,
    created: member.createdAt,
  }));

  return (
    <AdminLayout title="Members" description="Manage members, sellers, and role-based access.">
      <CrudTable title="Members" description="Role-based member records are ready for future authentication and permission systems." columns={["Email", "Role", "Created"]} rows={rows} />
    </AdminLayout>
  );
}
