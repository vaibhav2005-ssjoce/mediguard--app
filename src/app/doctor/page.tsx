import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DoctorDashboardPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Doctor Dashboard</CardTitle>
          <p className="text-muted-foreground">
            Manage appointments and create prescriptions from the sidebar.
          </p>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Dashboard content will be expanded in Step 3 (Doctor prescription module).
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
