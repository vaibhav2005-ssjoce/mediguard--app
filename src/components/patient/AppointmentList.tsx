"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setAppointments,
  cancelAppointment,
  setAppointmentsLoading,
  setAppointmentsError,
} from "@/store/appointmentSlice";
import { patientApi } from "@/lib/patient-api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AppointmentList() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const appointments = useAppSelector((s) => s.appointment.appointments);
  const loading = useAppSelector((s) => s.appointment.loading);
  const error = useAppSelector((s) => s.appointment.error);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    dispatch(setAppointmentsLoading(true));
    dispatch(setAppointmentsError(null));
    patientApi
      .getAppointments(user.id)
      .then((data) => {
        if (!cancelled) dispatch(setAppointments(data));
      })
      .catch((e) => {
        if (!cancelled)
          dispatch(setAppointmentsError(e instanceof Error ? e.message : "Failed to load"));
      })
      .finally(() => {
        if (!cancelled) dispatch(setAppointmentsLoading(false));
      });
    return () => {
      cancelled = true;
    };
  }, [user?.id, dispatch]);

  const upcoming = appointments.filter(
    (a) => a.status === "scheduled" && new Date(`${a.date}T${a.time}`) >= new Date()
  );
  const pastOrCancelled = appointments.filter(
    (a) =>
      a.status !== "scheduled" ||
      new Date(`${a.date}T${a.time}`) < new Date()
  );

  async function handleCancel(id: string) {
    if (!user) return;
    try {
      await patientApi.cancelAppointment(user.id, id);
      dispatch(cancelAppointment(id));
    } catch (e) {
      dispatch(setAppointmentsError(e instanceof Error ? e.message : "Failed to cancel"));
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Appointments</CardTitle>
        <p className="text-sm text-muted-foreground">
          View upcoming appointments and cancel if needed.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <p className="text-sm text-destructive bg-destructive/10 p-2 rounded-md">{error}</p>
        )}
        {loading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : (
          <>
            <div>
              <h3 className="font-medium mb-2">Upcoming</h3>
              {upcoming.length === 0 ? (
                <p className="text-sm text-muted-foreground">No upcoming appointments.</p>
              ) : (
                <ul className="space-y-2">
                  {upcoming.map((a) => (
                    <li
                      key={a.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border p-3"
                    >
                      <div>
                        <p className="font-medium">{a.doctorName}</p>
                        <p className="text-sm text-muted-foreground">
                          {a.date} at {a.time}
                          {a.reason ? ` · ${a.reason}` : ""}
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleCancel(a.id)}
                      >
                        Cancel
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {pastOrCancelled.length > 0 && (
              <div>
                <h3 className="font-medium mb-2">Past / Cancelled</h3>
                <ul className="space-y-2">
                  {pastOrCancelled.map((a) => (
                    <li
                      key={a.id}
                      className="rounded-lg border border-border p-3 opacity-75"
                    >
                      <p className="font-medium">{a.doctorName}</p>
                      <p className="text-sm text-muted-foreground">
                        {a.date} at {a.time} · {a.status}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
