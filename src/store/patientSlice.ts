import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { VitalsEntry, Medication, MedicalRecord } from "@/types/patient";

interface PatientState {
  vitals: VitalsEntry[];
  medications: Medication[];
  records: MedicalRecord[];
  loading: boolean;
  error: string | null;
}

const initialState: PatientState = {
  vitals: [],
  medications: [],
  records: [],
  loading: false,
  error: null,
};

const patientSlice = createSlice({
  name: "patient",
  initialState,
  reducers: {
    setVitals: (state, action: PayloadAction<VitalsEntry[]>) => {
      state.vitals = action.payload;
    },
    addVitals: (state, action: PayloadAction<VitalsEntry>) => {
      state.vitals.unshift(action.payload);
    },
    setMedications: (state, action: PayloadAction<Medication[]>) => {
      state.medications = action.payload;
    },
    addMedication: (state, action: PayloadAction<Medication>) => {
      state.medications.push(action.payload);
    },
    removeMedication: (state, action: PayloadAction<string>) => {
      state.medications = state.medications.filter((m) => m.id !== action.payload);
    },
    setRecords: (state, action: PayloadAction<MedicalRecord[]>) => {
      state.records = action.payload;
    },
    addRecord: (state, action: PayloadAction<MedicalRecord>) => {
      state.records.unshift(action.payload);
    },
    removeRecord: (state, action: PayloadAction<string>) => {
      state.records = state.records.filter((r) => r.id !== action.payload);
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setVitals,
  addVitals,
  setMedications,
  addMedication,
  removeMedication,
  setRecords,
  addRecord,
  removeRecord,
  setLoading,
  setError,
} = patientSlice.actions;
export default patientSlice.reducer;
