import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PharmacyDashboardPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Pharmacy Dashboard</CardTitle>
          <p className="text-muted-foreground">
            View prescription inbox and manage inventory from the sidebar.
          </p>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Dashboard content will be expanded in Step 4 (Pharmacy inventory).
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
