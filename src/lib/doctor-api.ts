import type { Prescription, PrescriptionMedicine } from "@/types/prescription";

const prescriptions: Prescription[] = [];

function delay(ms = 300) {
  return new Promise((r) => setTimeout(r, ms));
}

/** Mock patients for doctor to select when creating prescription */
export const MOCK_PATIENTS = [
  { id: "1", name: "John Patient" },
  { id: "2", name: "Alice Doe" },
  { id: "3", name: "Bob Smith" },
];

export const doctorApi = {
  async createPrescription(
    data: Omit<Prescription, "id" | "createdAt" | "status">
  ): Promise<Prescription> {
    await delay();
    const id = `rx-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const full: Prescription = {
      ...data,
      id,
      createdAt: new Date().toISOString(),
      status: "pending",
    };
    prescriptions.push(full);
    return full;
  },

  async getPrescriptionsForDoctor(doctorId: string): Promise<Prescription[]> {
    await delay();
    return [...prescriptions]
      .filter((p) => p.doctorId === doctorId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  async getAllPrescriptions(): Promise<Prescription[]> {
    await delay();
    return [...prescriptions].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },
};

/** Used by pharmacy to get pending prescriptions */
export function getPrescriptionsStore(): Prescription[] {
  return prescriptions;
}
