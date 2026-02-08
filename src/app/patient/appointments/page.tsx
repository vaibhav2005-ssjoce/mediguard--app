"use client";

import { AppointmentBooking } from "@/components/patient/AppointmentBooking";
import { AppointmentList } from "@/components/patient/AppointmentList";

export default function AppointmentsPage() {
  return (
    <div className="space-y-6">
      <AppointmentBooking />
      <AppointmentList />
    </div>
  );
}
