"use client";

import { CurrentMedications } from "@/components/patient/CurrentMedications";
import { MedicationForm } from "@/components/patient/MedicationForm";

export default function MedicationsPage() {
  return (
    <div className="space-y-6">
      <CurrentMedications />
      <MedicationForm />
    </div>
  );
}
