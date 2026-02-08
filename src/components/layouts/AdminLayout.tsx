"use client";

import { DashboardLayout } from "./DashboardLayout";

const ADMIN_NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/users", label: "User Management" },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout
      title="Admin Portal"
      role="admin"
      navItems={ADMIN_NAV}
    >
      {children}
    </DashboardLayout>
  );
}
