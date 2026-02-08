"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addMedication, setError } from "@/store/patientSlice";
import { patientApi } from "@/lib/patient-api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const schema = z.object({
  medicineName: z.string().min(1, "Medicine name required"),
  dosage: z.string().min(1, "Dosage required"),
  frequency: z.string().min(1, "Frequency required"),
  duration: z.string().min(1, "Duration required"),
});

type FormValues = z.infer<typeof schema>;

export function MedicationForm() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { medicineName: "", dosage: "", frequency: "", duration: "" },
  });

  async function onSubmit(data: FormValues) {
    if (!user) return;
    dispatch(setError(null));
    try {
      const med = await patientApi.addMedication({
        patientId: user.id,
        medicineName: data.medicineName,
        dosage: data.dosage,
        frequency: data.frequency,
        duration: data.duration,
      });
      dispatch(addMedication(med));
      reset();
    } catch (e) {
      dispatch(setError(e instanceof Error ? e.message : "Failed to add"));
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add Medication</CardTitle>
        <p className="text-sm text-muted-foreground">
          Medicine name, dosage, frequency, duration.
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label>Medicine name</Label>
            <Input {...register("medicineName")} placeholder="e.g. Paracetamol" />
            {errors.medicineName && (
              <p className="text-sm text-destructive">{errors.medicineName.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label>Dosage</Label>
            <Input {...register("dosage")} placeholder="e.g. 500mg" />
            {errors.dosage && (
              <p className="text-sm text-destructive">{errors.dosage.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label>Frequency</Label>
            <Input {...register("frequency")} placeholder="e.g. Twice daily" />
            {errors.frequency && (
              <p className="text-sm text-destructive">{errors.frequency.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label>Duration</Label>
            <Input {...register("duration")} placeholder="e.g. 7 days" />
            {errors.duration && (
              <p className="text-sm text-destructive">{errors.duration.message}</p>
            )}
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Adding..." : "Add Medication"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
