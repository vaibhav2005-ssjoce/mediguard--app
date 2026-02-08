import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Admin Dashboard</CardTitle>
          <p className="text-muted-foreground">
            Manage users and roles from the sidebar.
          </p>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            User management will be expanded in Step 5 (Admin).
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
