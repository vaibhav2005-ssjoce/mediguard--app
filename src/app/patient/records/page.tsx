"use client";

import { RecordsUpload } from "@/components/patient/RecordsUpload";
import { RecordsList } from "@/components/patient/RecordsList";

export default function RecordsPage() {
  return (
    <div className="space-y-6">
      <RecordsUpload />
      <RecordsList />
    </div>
  );
}
