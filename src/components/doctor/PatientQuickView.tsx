"use client";

import { useState, useEffect } from "react";
import { patientApi } from "@/lib/patient-api";
import type { VitalsEntry, Medication } from "@/types/patient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface PatientQuickViewProps {
  patientId: string;
  patientName: string;
  onClose: () => void;
}

/** Basic patient details and recent vitals/medications for doctor view */
export function PatientQuickView({ patientId, patientName, onClose }: PatientQuickViewProps) {
  const [vitals, setVitals] = useState<VitalsEntry[]>([]);
  const [medications, setMedications] = useState<Medication[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    Promise.all([
      patientApi.getVitals(patientId),
      patientApi.getMedications(patientId),
    ])
      .then(([v, m]) => {
        if (!cancelled) {
          setVitals(v.slice(0, 5));
          setMedications(m.slice(0, 10));
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [patientId]);

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg">Patient: {patientName}</CardTitle>
        <Button variant="ghost" size="sm" onClick={onClose}>
          Close
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading ? (
          <p className="text-muted-foreground text-sm">Loading...</p>
        ) : (
          <>
            <div>
              <h4 className="text-sm font-medium mb-1">Recent vitals</h4>
              {vitals.length === 0 ? (
                <p className="text-sm text-muted-foreground">No vitals recorded.</p>
              ) : (
                <ul className="text-sm space-y-1">
                  {vitals.map((v) => (
                    <li key={v.id}>
                      {v.date}: BP {v.bloodPressureSystolic}/{v.bloodPressureDiastolic}, HR {v.heartRate}, BMI {v.bmi}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div>
              <h4 className="text-sm font-medium mb-1">Current medications</h4>
              {medications.length === 0 ? (
                <p className="text-sm text-muted-foreground">None listed.</p>
              ) : (
                <ul className="text-sm space-y-1">
                  {medications.map((m) => (
                    <li key={m.id}>
                      {m.medicineName} – {m.dosage}, {m.frequency}, {m.duration}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
