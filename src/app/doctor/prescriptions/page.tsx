"use client";

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setPrescriptions,
  setPrescriptionsLoading,
  setPrescriptionsError,
} from "@/store/prescriptionSlice";
import { doctorApi } from "@/lib/doctor-api";
import { PrescriptionForm } from "@/components/doctor/PrescriptionForm";
import { PrescriptionPreview } from "@/components/doctor/PrescriptionPreview";
import type { Prescription } from "@/types/prescription";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function PrescriptionsPage() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const prescriptions = useAppSelector((s) => s.prescription.list);
  const loading = useAppSelector((s) => s.prescription.loading);
  const error = useAppSelector((s) => s.prescription.error);
  const [preview, setPreview] = useState<Prescription | null>(null);

  useEffect(() => {
    if (!user?.id) return;
    let cancelled = false;
    dispatch(setPrescriptionsLoading(true));
    dispatch(setPrescriptionsError(null));
    doctorApi
      .getPrescriptionsForDoctor(user.id)
      .then((data) => {
        if (!cancelled) dispatch(setPrescriptions(data));
      })
      .catch((e) => {
        if (!cancelled) dispatch(setPrescriptionsError(e instanceof Error ? e.message : "Failed to load"));
      })
      .finally(() => {
        if (!cancelled) dispatch(setPrescriptionsLoading(false));
      });
  }, [user?.id, dispatch]);

  return (
    <div className="space-y-6">
      {error && (
        <p className="text-sm text-destructive bg-destructive/10 p-2 rounded-md">{error}</p>
      )}
      <PrescriptionForm />
      <Card>
        <CardHeader>
          <CardTitle>Recent prescriptions</CardTitle>
          <p className="text-sm text-muted-foreground">
            Click a prescription to view or print.
          </p>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : prescriptions.length === 0 ? (
            <p className="text-muted-foreground">No prescriptions yet.</p>
          ) : (
            <ul className="space-y-2">
              {prescriptions.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between rounded-lg border border-border p-3"
                >
                  <div>
                    <p className="font-medium">{p.patientName}</p>
                    <p className="text-sm text-muted-foreground">
                      {p.diagnosis} · {new Date(p.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setPreview(p)}>
                    View / Print
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
      {preview && (
        <PrescriptionPreview
          prescription={preview}
          onClose={() => setPreview(null)}
          showPrint
        />
      )}
    </div>
  );
}
