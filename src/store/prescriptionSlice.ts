import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Prescription } from "@/types/prescription";

interface PrescriptionState {
  list: Prescription[];
  loading: boolean;
  error: string | null;
}

const initialState: PrescriptionState = {
  list: [],
  loading: false,
  error: null,
};

const prescriptionSlice = createSlice({
  name: "prescription",
  initialState,
  reducers: {
    setPrescriptions: (state, action: PayloadAction<Prescription[]>) => {
      state.list = action.payload;
    },
    addPrescription: (state, action: PayloadAction<Prescription>) => {
      state.list.unshift(action.payload);
    },
    setPrescriptionProcessed: (state, action: PayloadAction<string>) => {
      const p = state.list.find((x) => x.id === action.payload);
      if (p) p.status = "processed";
    },
    setPrescriptionsLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setPrescriptionsError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setPrescriptions,
  addPrescription,
  setPrescriptionProcessed,
  setPrescriptionsLoading,
  setPrescriptionsError,
} = prescriptionSlice.actions;
export default prescriptionSlice.reducer;
