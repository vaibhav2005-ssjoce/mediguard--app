"use client";

import { useAppSelector } from "@/store/hooks";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/** Display vitals history as a simple line chart (last 10 entries by date) */
export function VitalsChart() {
  const vitals = useAppSelector((s) => s.patient.vitals);

  const chartData = vitals
    .slice(0, 10)
    .map((v) => ({
      date: v.date.slice(0, 10),
      bp: `${v.bloodPressureSystolic}/${v.bloodPressureDiastolic}`,
      systolic: v.bloodPressureSystolic,
      diastolic: v.bloodPressureDiastolic,
      bloodSugar: v.bloodSugar,
      heartRate: v.heartRate,
      weight: v.weight,
      bmi: v.bmi,
    }))
    .reverse();

  if (chartData.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Vitals History</CardTitle>
          <p className="text-sm text-muted-foreground">Line chart (Recharts)</p>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground py-8 text-center">
            No vitals recorded yet. Save vitals above to see the chart.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Vitals History</CardTitle>
        <p className="text-sm text-muted-foreground">
          Last {chartData.length} entries – Blood pressure, sugar, heart rate, weight, BMI
        </p>
      </CardHeader>
      <CardContent>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
                formatter={(value: number) => [value, ""]}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="systolic"
                name="BP Systolic"
                stroke="var(--primary)"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="diastolic"
                name="BP Diastolic"
                stroke="#64748b"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="bloodSugar"
                name="Blood Sugar"
                stroke="#dc2626"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="heartRate"
                name="Heart Rate"
                stroke="#16a34a"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="bmi"
                name="BMI"
                stroke="#ca8a04"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
