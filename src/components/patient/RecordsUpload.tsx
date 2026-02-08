"use client";

import { useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addRecord, setError } from "@/store/patientSlice";
import { patientApi } from "@/lib/patient-api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/** Upload PDF medical reports. Demo: we accept file input and store filename + metadata (no actual file storage). */
export function RecordsUpload() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!user) return;
    const file = e.target.files?.[0];
    if (!file) return;
    dispatch(setError(null));
    try {
      const record = await patientApi.addRecord({
        patientId: user.id,
        fileName: file.name,
        fileSize: file.size,
      });
      dispatch(addRecord(record));
      e.target.value = "";
    } catch (err) {
      dispatch(setError(err instanceof Error ? err.message : "Upload failed"));
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Medical Report</CardTitle>
        <p className="text-sm text-muted-foreground">
          Upload PDF medical reports. File name and metadata are stored (demo: file content not stored).
        </p>
      </CardHeader>
      <CardContent>
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileChange}
          className="hidden"
        />
        <Button type="button" onClick={() => inputRef.current?.click()}>
          Choose PDF file
        </Button>
      </CardContent>
    </Card>
  );
}
