"use client";

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setDoctorAppointments,
  setDoctorLoading,
  setDoctorError,
} from "@/store/doctorSlice";
import { getAppointmentsForDoctor } from "@/lib/patient-api";
import { MOCK_PATIENTS } from "@/lib/doctor-api";
import { PatientQuickView } from "./PatientQuickView";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function DoctorAppointments() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const appointments = useAppSelector((s) => s.doctor.appointments);
  const loading = useAppSelector((s) => s.doctor.loading);
  const error = useAppSelector((s) => s.doctor.error);
  const [quickViewPatient, setQuickViewPatient] = useState<{
    id: string;
    name: string;
  } | null>(null);

  useEffect(() => {
    if (!user?.id) return;
    let cancelled = false;
    dispatch(setDoctorLoading(true));
    dispatch(setDoctorError(null));
    getAppointmentsForDoctor(user.id)
      .then((data) => {
        if (!cancelled) dispatch(setDoctorAppointments(data));
      })
      .catch((e) => {
        if (!cancelled)
          dispatch(setDoctorError(e instanceof Error ? e.message : "Failed to load"));
      })
      .finally(() => {
        if (!cancelled) dispatch(setDoctorLoading(false));
      });
    return () => {
      cancelled = true;
    };
  }, [user?.id, dispatch]);

  const today = new Date().toISOString().split("T")[0];
  const todayAppointments = appointments.filter((a) => a.date === today);
  const upcoming = appointments.filter((a) => a.date >= today).filter((a) => a.date !== today);

  return (
    <div className="space-y-6">
      {error && (
        <p className="text-sm text-destructive bg-destructive/10 p-2 rounded-md">{error}</p>
      )}
      {quickViewPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="relative">
            <PatientQuickView
              patientId={quickViewPatient.id}
              patientName={quickViewPatient.name}
              onClose={() => setQuickViewPatient(null)}
            />
          </div>
        </div>
      )}
      <Card>
        <CardHeader>
          <CardTitle>Daily appointments</CardTitle>
          <p className="text-sm text-muted-foreground">
            View today&apos;s schedule and open patient record.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {loading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : (
            <>
              <div>
                <h3 className="font-medium mb-2">Today ({today})</h3>
                {todayAppointments.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No appointments today.</p>
                ) : (
                  <ul className="space-y-2">
                    {todayAppointments.map((a) => (
                      <li
                        key={a.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border p-3"
                      >
                        <div>
                          <p className="font-medium">{a.time}</p>
                          <p className="text-sm text-muted-foreground">
                            {MOCK_PATIENTS.find((p) => p.id === a.patientId)?.name ?? a.patientId}
                            {a.reason ? ` · ${a.reason}` : ""}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setQuickViewPatient({
                              id: a.patientId,
                              name: MOCK_PATIENTS.find((p) => p.id === a.patientId)?.name ?? `Patient ${a.patientId}`,
                            })
                          }
                          className="text-sm text-primary hover:underline"
                        >
                          View patient
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {upcoming.length > 0 && (
                <div>
                  <h3 className="font-medium mb-2">Upcoming</h3>
                  <ul className="space-y-2">
                    {upcoming.slice(0, 10).map((a) => (
                      <li
                        key={a.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border p-3"
                      >
                        <div>
                          <p className="font-medium">{a.date} at {a.time}</p>
                          <p className="text-sm text-muted-foreground">
                            {MOCK_PATIENTS.find((p) => p.id === a.patientId)?.name ?? a.patientId}
                            {a.reason ? ` · ${a.reason}` : ""}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setQuickViewPatient({
                              id: a.patientId,
                              name: MOCK_PATIENTS.find((p) => p.id === a.patientId)?.name ?? `Patient ${a.patientId}`,
                            })
                          }
                          className="text-sm text-primary hover:underline"
                        >
                          View patient
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
