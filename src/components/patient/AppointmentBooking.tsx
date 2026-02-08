"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addAppointment, setAppointmentsError } from "@/store/appointmentSlice";
import { patientApi, MOCK_DOCTORS } from "@/lib/patient-api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const schema = z.object({
  doctorId: z.string().min(1, "Select a doctor"),
  date: z.string().min(1, "Date required"),
  time: z.string().min(1, "Time required"),
  reason: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export function AppointmentBooking() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { doctorId: "", date: "", time: "", reason: "" },
  });

  async function onSubmit(data: FormValues) {
    if (!user) return;
    dispatch(setAppointmentsError(null));
    try {
      const doctor = MOCK_DOCTORS.find((d) => d.id === data.doctorId);
      const appointment = await patientApi.bookAppointment({
        patientId: user.id,
        doctorId: data.doctorId,
        doctorName: doctor?.name ?? "Doctor",
        date: data.date,
        time: data.time,
        reason: data.reason,
      });
      dispatch(addAppointment(appointment));
      reset();
    } catch (e) {
      dispatch(setAppointmentsError(e instanceof Error ? e.message : "Failed to book"));
    }
  }

  const minDate = new Date().toISOString().split("T")[0];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Book Appointment</CardTitle>
        <p className="text-sm text-muted-foreground">
          Select doctor, date, time, and optional reason.
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label>Doctor</Label>
            <select
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              {...register("doctorId")}
            >
              <option value="">Select doctor</option>
              {MOCK_DOCTORS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
            {errors.doctorId && (
              <p className="text-sm text-destructive">{errors.doctorId.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label>Date</Label>
            <Input type="date" min={minDate} {...register("date")} />
            {errors.date && (
              <p className="text-sm text-destructive">{errors.date.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label>Time</Label>
            <Input type="time" {...register("time")} />
            {errors.time && (
              <p className="text-sm text-destructive">{errors.time.message}</p>
            )}
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label>Reason (optional)</Label>
            <Input {...register("reason")} placeholder="e.g. Checkup" />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Booking..." : "Book Appointment"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
