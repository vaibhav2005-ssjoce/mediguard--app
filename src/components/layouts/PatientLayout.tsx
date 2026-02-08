"use client";

import { DashboardLayout } from "./DashboardLayout";

const PATIENT_NAV = [
  { href: "/patient", label: "Dashboard" },
  { href: "/patient/vitals", label: "Vitals" },
  { href: "/patient/medications", label: "Medications" },
  { href: "/patient/appointments", label: "Appointments" },
  { href: "/patient/records", label: "Medical Records" },
];

export function PatientLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout
      title="Patient Portal"
      role="patient"
      navItems={PATIENT_NAV}
    >
      {children}
    </DashboardLayout>
  );
}
