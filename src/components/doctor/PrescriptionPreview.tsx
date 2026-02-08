"use client";

import { useRef } from "react";
import type { Prescription } from "@/types/prescription";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface PrescriptionPreviewProps {
  prescription: Prescription;
  onClose?: () => void;
  showPrint?: boolean;
}

/** Printable prescription view */
export function PrescriptionPreview({
  prescription,
  onClose,
  showPrint = true,
}: PrescriptionPreviewProps) {
  const printRef = useRef<HTMLDivElement>(null);

  function handlePrint() {
    const content = printRef.current;
    if (!content) return;
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head><title>Prescription ${prescription.id}</title></head>
        <body style="font-family: system-ui; padding: 2rem; max-width: 600px;">
          ${content.innerHTML}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
    printWindow.close();
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-lg">Prescription</CardTitle>
        <div className="flex gap-2">
          {showPrint && (
            <Button variant="outline" size="sm" onClick={handlePrint}>
              Print
            </Button>
          )}
          {onClose && (
            <Button variant="ghost" size="sm" onClick={onClose}>
              Close
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div ref={printRef} className="space-y-4 text-sm">
          <div className="grid grid-cols-2 gap-2">
            <p><strong>Doctor:</strong> {prescription.doctorName}</p>
            <p><strong>Date:</strong> {new Date(prescription.createdAt).toLocaleDateString()}</p>
            <p><strong>Patient:</strong> {prescription.patientName}</p>
            <p><strong>ID:</strong> {prescription.id}</p>
          </div>
          <div>
            <p><strong>Diagnosis:</strong></p>
            <p className="mt-1">{prescription.diagnosis}</p>
          </div>
          <div>
            <p><strong>Medicines</strong></p>
            <table className="mt-2 w-full border-collapse border border-border">
              <thead>
                <tr className="bg-muted">
                  <th className="border border-border p-2 text-left">Medicine</th>
                  <th className="border border-border p-2 text-left">Dosage</th>
                  <th className="border border-border p-2 text-left">Frequency</th>
                  <th className="border border-border p-2 text-left">Duration</th>
                </tr>
              </thead>
              <tbody>
                {prescription.medicines.map((m, i) => (
                  <tr key={i}>
                    <td className="border border-border p-2">{m.medicineName}</td>
                    <td className="border border-border p-2">{m.dosage}</td>
                    <td className="border border-border p-2">{m.frequency}</td>
                    <td className="border border-border p-2">{m.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
