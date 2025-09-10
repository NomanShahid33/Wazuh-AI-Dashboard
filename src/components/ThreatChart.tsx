import { Card } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend, BarChart, Bar } from "recharts";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const hourlyData = [
  { time: "00:00", threats: 45, normal: 1200, falsePositives: 8 },
  { time: "01:00", threats: 32, normal: 980, falsePositives: 5 },
  { time: "02:00", threats: 28, normal: 750, falsePositives: 3 },
  { time: "03:00", threats: 35, normal: 650, falsePositives: 4 },
  { time: "04:00", threats: 42, normal: 720, falsePositives: 6 },
  { time: "05:00", threats: 58, normal: 890, falsePositives: 9 },
  { time: "06:00", threats: 78, normal: 1400, falsePositives: 12 },
  { time: "07:00", threats: 95, normal: 1800, falsePositives: 15 },
  { time: "08:00", threats: 125, normal: 2200, falsePositives: 18 },
  { time: "09:00", threats: 142, normal: 2500, falsePositives: 22 },
  { time: "10:00", threats: 156, normal: 2800, falsePositives: 25 },
  { time: "11:00", threats: 138, normal: 2650, falsePositives: 20 },
  { time: "12:00", threats: 145, normal: 2750, falsePositives: 23 },
  { time: "13:00", threats: 132, normal: 2600, falsePositives: 19 },
  { time: "14:00", threats: 128, normal: 2550, falsePositives: 18 },
  { time: "15:00", threats: 135, normal: 2700, falsePositives: 21 },
  { time: "16:00", threats: 148, normal: 2850, falsePositives: 24 },
  { time: "17:00", threats: 152, normal: 2900, falsePositives: 26 },
  { time: "18:00", threats: 145, normal: 2650, falsePositives: 22 },
  { time: "19:00", threats: 118, normal: 2200, falsePositives: 17 },
  { time: "20:00", threats: 98, normal: 1800, falsePositives: 14 },
  { time: "21:00", threats: 85, normal: 1500, falsePositives: 12 },
  { time: "22:00", threats: 72, normal: 1300, falsePositives: 10 },
  { time: "23:00", threats: 58, normal: 1100, falsePositives: 8 },
];

export function ThreatChart() {
  const [chartType, setChartType] = useState<"line" | "bar">("line");

  return (
    <Card className="p-6 shadow-card border-border/50 bg-card/95 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-foreground">Security Events Timeline</h3>
          <p className="text-sm text-muted-foreground">24-hour threat detection analysis</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={chartType === "line" ? "default" : "secondary"}
            size="sm"
            onClick={() => setChartType("line")}
            className="bg-primary/10 border-primary/20 hover:bg-primary/20"
          >
            Line
          </Button>
          <Button
            variant={chartType === "bar" ? "default" : "secondary"}
            size="sm"
            onClick={() => setChartType("bar")}
            className="bg-primary/10 border-primary/20 hover:bg-primary/20"
          >
            Bar
          </Button>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "line" ? (
            <LineChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="time" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Legend />
              <Line
                type="monotone"
                dataKey="threats"
                stroke="hsl(var(--destructive))"
                strokeWidth={3}
                name="Threats"
                dot={{ fill: "hsl(var(--destructive))", strokeWidth: 2, r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="normal"
                stroke="hsl(var(--success))"
                strokeWidth={2}
                name="Normal Logs"
                dot={{ fill: "hsl(var(--success))", strokeWidth: 2, r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="falsePositives"
                stroke="hsl(var(--warning))"
                strokeWidth={2}
                name="False Positives"
                dot={{ fill: "hsl(var(--warning))", strokeWidth: 2, r: 3 }}
              />
            </LineChart>
          ) : (
            <BarChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="time" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Legend />
              <Bar
                dataKey="threats"
                fill="hsl(var(--destructive))"
                name="Threats"
                radius={[2, 2, 0, 0]}
              />
              <Bar
                dataKey="falsePositives"
                fill="hsl(var(--warning))"
                name="False Positives"
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </Card>
  );
}