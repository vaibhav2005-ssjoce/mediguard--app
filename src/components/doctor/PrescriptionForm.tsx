"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addPrescription, setPrescriptionsError } from "@/store/prescriptionSlice";
import { doctorApi, MOCK_PATIENTS } from "@/lib/doctor-api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const medicineSchema = z.object({
  medicineName: z.string().min(1, "Required"),
  dosage: z.string().min(1, "Required"),
  frequency: z.string().min(1, "Required"),
  duration: z.string().min(1, "Required"),
});

const formSchema = z.object({
  patientId: z.string().min(1, "Select patient"),
  diagnosis: z.string().min(1, "Diagnosis required"),
  medicines: z.array(medicineSchema).min(1, "Add at least one medicine"),
});

type FormValues = z.infer<typeof formSchema>;

export function PrescriptionForm() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      patientId: "",
      diagnosis: "",
      medicines: [{ medicineName: "", dosage: "", frequency: "", duration: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "medicines" });

  async function onSubmit(data: FormValues) {
    if (!user) return;
    dispatch(setPrescriptionsError(null));
    try {
      const patient = MOCK_PATIENTS.find((p) => p.id === data.patientId);
      const prescription = await doctorApi.createPrescription({
        doctorId: user.id,
        doctorName: user.name,
        patientId: data.patientId,
        patientName: patient?.name ?? data.patientId,
        diagnosis: data.diagnosis,
        medicines: data.medicines,
      });
      dispatch(addPrescription(prescription));
      reset({
        patientId: "",
        diagnosis: "",
        medicines: [{ medicineName: "", dosage: "", frequency: "", duration: "" }],
      });
    } catch (e) {
      dispatch(setPrescriptionsError(e instanceof Error ? e.message : "Failed to save"));
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>New prescription</CardTitle>
        <p className="text-sm text-muted-foreground">
          Select patient, enter diagnosis, and add medicines.
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label>Patient</Label>
            <select
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              {...register("patientId")}
            >
              <option value="">Select patient</option>
              {MOCK_PATIENTS.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
            {errors.patientId && (
              <p className="text-sm text-destructive">{errors.patientId.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label>Diagnosis</Label>
            <Input {...register("diagnosis")} placeholder="e.g. Upper respiratory infection" />
            {errors.diagnosis && (
              <p className="text-sm text-destructive">{errors.diagnosis.message}</p>
            )}
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Medicines</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => append({ medicineName: "", dosage: "", frequency: "", duration: "" })}
              >
                Add medicine
              </Button>
            </div>
            {errors.medicines?.message && (
              <p className="text-sm text-destructive mb-2">{errors.medicines.message}</p>
            )}
            <div className="space-y-3">
              {fields.map((field, index) => (
                <div key={field.id} className="grid gap-2 rounded-lg border border-border p-3 sm:grid-cols-2">
                  <div className="space-y-1 sm:col-span-2">
                    <Label className="text-xs">Medicine name</Label>
                    <Input {...register(`medicines.${index}.medicineName`)} placeholder="Name" />
                    {errors.medicines?.[index]?.medicineName && (
                      <p className="text-sm text-destructive">{errors.medicines[index]?.medicineName?.message}</p>
                    )}
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Dosage</Label>
                    <Input {...register(`medicines.${index}.dosage`)} placeholder="e.g. 500mg" />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Frequency</Label>
                    <Input {...register(`medicines.${index}.frequency`)} placeholder="e.g. Twice daily" />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Duration</Label>
                    <Input {...register(`medicines.${index}.duration`)} placeholder="e.g. 7 days" />
                  </div>
                  <div className="sm:col-span-2">
                    <Button type="button" variant="ghost" size="sm" onClick={() => remove(index)} disabled={fields.length <= 1}>
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Save prescription"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
