import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PatientDashboardPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Welcome to Patient Portal</CardTitle>
          <p className="text-muted-foreground">
            Use the sidebar to manage your vitals, medications, appointments, and medical records.
          </p>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Dashboard content will be expanded in Step 2 (Patient dashboard).
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
