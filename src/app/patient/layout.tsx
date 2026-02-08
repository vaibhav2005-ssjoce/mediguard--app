import { PatientLayout } from "@/components/layouts/PatientLayout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PatientLayout>{children}</PatientLayout>;
}
