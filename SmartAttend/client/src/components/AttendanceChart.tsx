import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

interface ChartData {
  date: string;
  present: number;
  absent: number;
  late: number;
}

interface AttendanceChartProps {
  data: ChartData[];
  title: string;
}

export default function AttendanceChart({ data, title }: AttendanceChartProps) {
  return (
    <Card className="hover-elevate">
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                dataKey="date" 
                className="text-xs fill-muted-foreground"
                tick={{ fontSize: 12 }}
              />
              <YAxis 
                className="text-xs fill-muted-foreground"
                tick={{ fontSize: 12 }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                  fontSize: '12px'
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="present"
                stroke="hsl(142, 76%, 36%)"
                strokeWidth={2}
                name="Present"
                dot={{ fill: "hsl(142, 76%, 36%)", strokeWidth: 2, r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="absent"
                stroke="hsl(0, 84%, 60%)"
                strokeWidth={2}
                name="Absent"
                dot={{ fill: "hsl(0, 84%, 60%)", strokeWidth: 2, r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="late"
                stroke="hsl(38, 92%, 50%)"
                strokeWidth={2}
                name="Late"
                dot={{ fill: "hsl(38, 92%, 50%)", strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}