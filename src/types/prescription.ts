/** Single medicine line in a prescription */
export interface PrescriptionMedicine {
  medicineName: string;
  dosage: string;
  frequency: string;
  duration: string;
}

/** Full prescription created by doctor */
export interface Prescription {
  id: string;
  doctorId: string;
  doctorName: string;
  patientId: string;
  patientName: string;
  diagnosis: string;
  medicines: PrescriptionMedicine[];
  createdAt: string; // ISO
  status: "pending" | "processed";
}
