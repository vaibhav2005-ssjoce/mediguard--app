"use client";

import { DashboardLayout } from "./DashboardLayout";

const DOCTOR_NAV = [
  { href: "/doctor", label: "Dashboard" },
  { href: "/doctor/appointments", label: "Appointments" },
  { href: "/doctor/prescriptions", label: "Prescriptions" },
];

export function DoctorLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout
      title="Doctor Portal"
      role="doctor"
      navItems={DOCTOR_NAV}
    >
      {children}
    </DashboardLayout>
  );
}
