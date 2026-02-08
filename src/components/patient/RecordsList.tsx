"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setRecords, setLoading, setError } from "@/store/patientSlice";
import { patientApi } from "@/lib/patient-api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function RecordsList() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const records = useAppSelector((s) => s.patient.records);
  const loading = useAppSelector((s) => s.patient.loading);
  const error = useAppSelector((s) => s.patient.error);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    dispatch(setLoading(true));
    dispatch(setError(null));
    patientApi
      .getRecords(user.id)
      .then((data) => {
        if (!cancelled) dispatch(setRecords(data));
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
        <CardTitle>Uploaded Records</CardTitle>
        <p className="text-sm text-muted-foreground">
          List of uploaded medical report files.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <p className="text-sm text-destructive bg-destructive/10 p-2 rounded-md">{error}</p>
        )}
        {loading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : records.length === 0 ? (
          <p className="text-muted-foreground py-4">No records uploaded yet.</p>
        ) : (
          <ul className="space-y-2">
            {records.map((r) => (
              <li
                key={r.id}
                className="flex items-center justify-between rounded-lg border border-border p-3"
              >
                <div>
                  <p className="font-medium">{r.fileName}</p>
                  <p className="text-sm text-muted-foreground">
                    Uploaded {new Date(r.uploadedAt).toLocaleString()}
                    {r.fileSize != null ? ` · ${(r.fileSize / 1024).toFixed(1)} KB` : ""}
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
