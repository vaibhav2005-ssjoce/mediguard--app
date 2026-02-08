import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Appointment } from "@/types/patient";

interface DoctorState {
  appointments: Appointment[];
  loading: boolean;
  error: string | null;
}

const initialState: DoctorState = {
  appointments: [],
  loading: false,
  error: null,
};

const doctorSlice = createSlice({
  name: "doctor",
  initialState,
  reducers: {
    setDoctorAppointments: (state, action: PayloadAction<Appointment[]>) => {
      state.appointments = action.payload;
    },
    setDoctorLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setDoctorError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { setDoctorAppointments, setDoctorLoading, setDoctorError } =
  doctorSlice.actions;
export default doctorSlice.reducer;
