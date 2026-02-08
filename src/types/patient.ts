/** Single vitals entry for a patient */
export interface VitalsEntry {
  id: string;
  patientId: string;
  date: string; // ISO date
  bloodPressureSystolic: number;
  bloodPressureDiastolic: number;
  bloodSugar: number; // mg/dL
  heartRate: number;
  weight: number; // kg
  bmi: number; // calculated
}

/** Current medication item */
export interface Medication {
  id: string;
  patientId: string;
  medicineName: string;
  dosage: string;
  frequency: string;
  duration: string;
}

/** Appointment */
export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  date: string; // ISO date
  time: string;
  reason?: string;
  status: "scheduled" | "cancelled" | "completed";
}

/** Uploaded medical record (file) */
export interface MedicalRecord {
  id: string;
  patientId: string;
  fileName: string;
  uploadedAt: string; // ISO
  fileSize?: number;
}
