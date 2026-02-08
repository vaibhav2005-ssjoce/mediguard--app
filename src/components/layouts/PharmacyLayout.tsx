"use client";

import { DashboardLayout } from "./DashboardLayout";

const PHARMACY_NAV = [
  { href: "/pharmacy", label: "Dashboard" },
  { href: "/pharmacy/inbox", label: "Prescription Inbox" },
  { href: "/pharmacy/inventory", label: "Inventory" },
];

export function PharmacyLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout
      title="Pharmacy Portal"
      role="pharmacy"
      navItems={PHARMACY_NAV}
    >
      {children}
    </DashboardLayout>
  );
}
