"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addVitals, setError } from "@/store/patientSlice";
import { patientApi, calculateBMI } from "@/lib/patient-api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const vitalsSchema = z.object({
  bloodPressureSystolic: z.coerce.number().min(70).max(200),
  bloodPressureDiastolic: z.coerce.number().min(40).max(130),
  bloodSugar: z.coerce.number().min(50).max(500),
  heartRate: z.coerce.number().min(40).max(200),
  weight: z.coerce.number().min(20).max(300),
});

type VitalsFormValues = z.infer<typeof vitalsSchema>;

export function VitalsForm() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<VitalsFormValues>({
    resolver: zodResolver(vitalsSchema),
    defaultValues: {
      bloodPressureSystolic: 120,
      bloodPressureDiastolic: 80,
      bloodSugar: 100,
      heartRate: 72,
      weight: 70,
    },
  });

  async function onSubmit(data: VitalsFormValues) {
    if (!user) return;
    dispatch(setError(null));
    try {
      const bmi = calculateBMI(data.weight);
      const entry = await patientApi.saveVitals({
        patientId: user.id,
        date: new Date().toISOString().split("T")[0],
        bloodPressureSystolic: data.bloodPressureSystolic,
        bloodPressureDiastolic: data.bloodPressureDiastolic,
        bloodSugar: data.bloodSugar,
        heartRate: data.heartRate,
        weight: data.weight,
        bmi,
      });
      dispatch(addVitals(entry));
      reset();
    } catch (e) {
      dispatch(setError(e instanceof Error ? e.message : "Failed to save vitals"));
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Record Vitals</CardTitle>
        <p className="text-sm text-muted-foreground">
          Enter your current vitals. BMI is calculated from weight (assuming height 1.7m for demo).
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Blood Pressure (Systolic)</Label>
            <Input
              type="number"
              {...register("bloodPressureSystolic")}
              placeholder="120"
            />
            {errors.bloodPressureSystolic && (
              <p className="text-sm text-destructive">{errors.bloodPressureSystolic.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label>Blood Pressure (Diastolic)</Label>
            <Input
              type="number"
              {...register("bloodPressureDiastolic")}
              placeholder="80"
            />
            {errors.bloodPressureDiastolic && (
              <p className="text-sm text-destructive">{errors.bloodPressureDiastolic.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label>Blood Sugar (mg/dL)</Label>
            <Input type="number" {...register("bloodSugar")} placeholder="100" />
            {errors.bloodSugar && (
              <p className="text-sm text-destructive">{errors.bloodSugar.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label>Heart Rate (bpm)</Label>
            <Input type="number" {...register("heartRate")} placeholder="72" />
            {errors.heartRate && (
              <p className="text-sm text-destructive">{errors.heartRate.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label>Weight (kg)</Label>
            <Input type="number" step="0.1" {...register("weight")} placeholder="70" />
            {errors.weight && (
              <p className="text-sm text-destructive">{errors.weight.message}</p>
            )}
          </div>
          <div className="flex items-end sm:col-span-2">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save Vitals"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
