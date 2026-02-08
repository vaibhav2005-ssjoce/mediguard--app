"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setMedications, setLoading, setError } from "@/store/patientSlice";
import { patientApi } from "@/lib/patient-api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function CurrentMedications() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const medications = useAppSelector((s) => s.patient.medications);
  const loading = useAppSelector((s) => s.patient.loading);
  const error = useAppSelector((s) => s.patient.error);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    dispatch(setLoading(true));
    dispatch(setError(null));
    patientApi
      .getMedications(user.id)
      .then((data) => {
        if (!cancelled) dispatch(setMedications(data));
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

  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Medications</CardTitle>
        <p className="text-sm text-muted-foreground">
          Medicine name, dosage, frequency, and duration. (Entries are for demo; add via form below.)
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <p className="text-sm text-destructive bg-destructive/10 p-2 rounded-md">{error}</p>
        )}
        {loading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : medications.length === 0 ? (
          <p className="text-muted-foreground py-4">No medications listed yet.</p>
        ) : (
          <ul className="space-y-3">
            {medications.map((m) => (
              <li
                key={m.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border p-3"
              >
                <div>
                  <p className="font-medium">{m.medicineName}</p>
                  <p className="text-sm text-muted-foreground">
                    {m.dosage} · {m.frequency} · {m.duration}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
