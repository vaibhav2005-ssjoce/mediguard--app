"use client";

import Link from "next/link";

interface PublicLayoutProps {
  children: React.ReactNode;
}

/** Layout for login/register – centered card, link to other auth page */
export function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md">{children}</div>
      <p className="mt-6 text-sm text-muted-foreground">
        Hospital & Pharmacy Management System
      </p>
    </div>
  );
}
