import type { VitalsEntry, Medication, Appointment, MedicalRecord } from "@/types/patient";

/** Calculate BMI from weight (kg) and height (m). For demo we use fixed height 1.7m if not provided. */
export function calculateBMI(weightKg: number, heightM: number = 1.7): number {
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
}

// In-memory mock data keyed by patientId (for demo; reset on refresh)
const vitalsByPatient: Record<string, VitalsEntry[]> = {};
const medicationsByPatient: Record<string, Medication[]> = {};
const appointmentsByPatient: Record<string, Appointment[]> = {};
const recordsByPatient: Record<string, MedicalRecord[]> = {};
/** All appointments (for doctor lookup by doctorId) */
const allAppointments: Appointment[] = [];

function ensureArrays(patientId: string) {
  if (!vitalsByPatient[patientId]) vitalsByPatient[patientId] = [];
  if (!medicationsByPatient[patientId]) medicationsByPatient[patientId] = [];
  if (!appointmentsByPatient[patientId]) appointmentsByPatient[patientId] = [];
  if (!recordsByPatient[patientId]) recordsByPatient[patientId] = [];
}

export const patientApi = {
  async getVitals(patientId: string): Promise<VitalsEntry[]> {
    await delay();
    ensureArrays(patientId);
    return [...vitalsByPatient[patientId]].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  },

  async saveVitals(entry: Omit<VitalsEntry, "id">): Promise<VitalsEntry> {
    await delay();
    const id = `v-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const full: VitalsEntry = { ...entry, id };
    ensureArrays(entry.patientId);
    vitalsByPatient[entry.patientId].unshift(full);
    return full;
  },

  async getMedications(patientId: string): Promise<Medication[]> {
    await delay();
    ensureArrays(patientId);
    return [...medicationsByPatient[patientId]];
  },

  async addMedication(med: Omit<Medication, "id">): Promise<Medication> {
    await delay();
    const id = `m-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const full: Medication = { ...med, id };
    ensureArrays(med.patientId);
    medicationsByPatient[med.patientId].push(full);
    return full;
  },

  async getAppointments(patientId: string): Promise<Appointment[]> {
    await delay();
    ensureArrays(patientId);
    return [...appointmentsByPatient[patientId]].sort(
      (a, b) =>
        new Date(`${b.date}T${b.time}`).getTime() -
        new Date(`${a.date}T${a.time}`).getTime()
    );
  },

  async bookAppointment(
    data: Omit<Appointment, "id" | "status">
  ): Promise<Appointment> {
    await delay();
    const id = `a-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const full: Appointment = { ...data, status: "scheduled", id };
    ensureArrays(data.patientId);
    appointmentsByPatient[data.patientId].push(full);
    allAppointments.push(full);
    return full;
  },

  async cancelAppointment(
    patientId: string,
    appointmentId: string
  ): Promise<void> {
    await delay();
    ensureArrays(patientId);
    const a = appointmentsByPatient[patientId].find((x) => x.id === appointmentId);
    if (a) a.status = "cancelled";
  },

  async getRecords(patientId: string): Promise<MedicalRecord[]> {
    await delay();
    ensureArrays(patientId);
    return [...recordsByPatient[patientId]].sort(
      (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );
  },

  async addRecord(record: Omit<MedicalRecord, "id" | "uploadedAt">): Promise<MedicalRecord> {
    await delay();
    const id = `r-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const full: MedicalRecord = {
      ...record,
      id,
      uploadedAt: new Date().toISOString(),
    };
    ensureArrays(record.patientId);
    recordsByPatient[record.patientId].unshift(full);
    return full;
  },
};

/** Mock doctors for booking (id "2" = doctor@demo.com so they see their appointments) */
export const MOCK_DOCTORS = [
  { id: "2", name: "Dr. Jane Smith" },
  { id: "d2", name: "Dr. John Doe" },
  { id: "d3", name: "Dr. Sarah Lee" },
];

/** Get appointments for a doctor (for doctor dashboard) */
export async function getAppointmentsForDoctor(doctorId: string): Promise<Appointment[]> {
  await delay();
  return [...allAppointments]
    .filter((a) => a.doctorId === doctorId && a.status === "scheduled")
    .sort(
      (a, b) =>
        new Date(`${a.date}T${a.time}`).getTime() -
        new Date(`${b.date}T${b.time}`).getTime()
    );
}

function delay(ms = 300) {
  return new Promise((r) => setTimeout(r, ms));
}
