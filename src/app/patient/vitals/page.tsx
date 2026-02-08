"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setVitals, setLoading, setError } from "@/store/patientSlice";
import { patientApi } from "@/lib/patient-api";
import { VitalsForm } from "@/components/patient/VitalsForm";
import { VitalsChart } from "@/components/patient/VitalsChart";

export default function VitalsPage() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    dispatch(setLoading(true));
    dispatch(setError(null));
    patientApi
      .getVitals(user.id)
      .then((data) => {
        if (!cancelled) dispatch(setVitals(data));
      })
      .catch((e) => {
        if (!cancelled) dispatch(setError(e instanceof Error ? e.message : "Failed to load"));
      })
      .finally(() => {
        if (!cancelled) dispatch(setLoading(false));
      });
    return () => {
      cancelled = true;
    };
  }, [user?.id, dispatch]);

  const error = useAppSelector((s) => s.patient.error);

  return (
    <div className="space-y-6">
      {error && (
        <p className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</p>
      )}
      <VitalsForm />
      <VitalsChart />
    </div>
  );
}
