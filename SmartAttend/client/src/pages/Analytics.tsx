import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AttendanceChart from "@/components/AttendanceChart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, TrendingDown, Users, Calendar, FileDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Mock data - todo: remove mock functionality
const weeklyData = [
  { date: "Week 1", present: 85, absent: 10, late: 5 },
  { date: "Week 2", present: 88, absent: 8, late: 4 },
  { date: "Week 3", present: 82, absent: 12, late: 6 },
  { date: "Week 4", present: 90, absent: 7, late: 3 },
];

const classData = [
  { name: "Math 101", attendance: 92, students: 32 },
  { name: "Physics 201", attendance: 88, students: 28 },
  { name: "Chemistry 301", attendance: 85, students: 25 },
  { name: "Biology 401", attendance: 95, students: 30 },
  { name: "English 101", attendance: 78, students: 35 },
];

const attendanceDistribution = [
  { name: "Present", value: 82, color: "hsl(142, 76%, 36%)" },
  { name: "Absent", value: 12, color: "hsl(0, 84%, 60%)" },
  { name: "Late", value: 6, color: "hsl(38, 92%, 50%)" },
];

export default function Analytics() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-muted-foreground">Comprehensive attendance insights and trends.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Select defaultValue="month">
            <SelectTrigger className="w-40" data-testid="select-period">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="semester">This Semester</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" data-testid="button-export" className="hover-elevate">
            <FileDown className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="hover-elevate">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Average Attendance</p>
                <p className="text-2xl font-bold">87.5%</p>
              </div>
              <div className="flex items-center gap-1 text-attendance-present">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm font-medium">+3.2%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Classes</p>
                <p className="text-2xl font-bold">28</p>
              </div>
              <Calendar className="w-8 h-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Students Tracked</p>
                <p className="text-2xl font-bold">245</p>
              </div>
              <Users className="w-8 h-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Absenteeism Rate</p>
                <p className="text-2xl font-bold">12.5%</p>
              </div>
              <div className="flex items-center gap-1 text-attendance-absent">
                <TrendingDown className="w-4 h-4" />
                <span className="text-sm font-medium">-1.8%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid gap-6 lg:grid-cols-2">
        <AttendanceChart data={weeklyData} title="Weekly Attendance Trends" />
        
        <Card className="hover-elevate">
          <CardHeader>
            <CardTitle>Attendance Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={attendanceDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {attendanceDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => [`${value}%`, 'Percentage']}
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-4">
              {attendanceDistribution.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span>{item.name}: {item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Class Performance */}
      <Card className="hover-elevate">
        <CardHeader>
          <CardTitle>Class Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="name" 
                  className="text-xs fill-muted-foreground"
                  tick={{ fontSize: 12 }}
                />
                <YAxis 
                  className="text-xs fill-muted-foreground"
                  tick={{ fontSize: 12 }}
                />
                <Tooltip 
                  formatter={(value) => [`${value}%`, 'Attendance Rate']}
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
                <Bar dataKey="attendance" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Top Performers & At Risk */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="hover-elevate">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-attendance-present" />
              Top Performers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: "Alice Johnson", rate: 98, class: "Math 101" },
                { name: "Carol Davis", rate: 96, class: "Physics 201" },
                { name: "Eva Brown", rate: 95, class: "Chemistry 301" },
                { name: "David Wilson", rate: 94, class: "Biology 401" },
              ].map((student, index) => (
                <div key={index} className="flex items-center justify-between p-2 rounded border hover-elevate">
                  <div>
                    <p className="text-sm font-medium">{student.name}</p>
                    <p className="text-xs text-muted-foreground">{student.class}</p>
                  </div>
                  <Badge className="bg-attendance-present/10 text-attendance-present">
                    {student.rate}%
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-attendance-absent" />
              Needs Attention
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: "Frank Miller", rate: 65, class: "English 101", trend: "declining" },
                { name: "Bob Smith", rate: 72, class: "Math 101", trend: "stable" },
                { name: "John Anderson", rate: 78, class: "Physics 201", trend: "improving" },
                { name: "Sarah Wilson", rate: 81, class: "Chemistry 301", trend: "declining" },
              ].map((student, index) => (
                <div key={index} className="flex items-center justify-between p-2 rounded border hover-elevate">
                  <div>
                    <p className="text-sm font-medium">{student.name}</p>
                    <p className="text-xs text-muted-foreground">{student.class}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge 
                      variant="secondary"
                      className={
                        student.rate < 70 
                          ? "bg-attendance-absent/10 text-attendance-absent" 
                          : "bg-attendance-late/10 text-attendance-late"
                      }
                    >
                      {student.rate}%
                    </Badge>
                    {student.trend === "declining" && <TrendingDown className="w-3 h-3 text-attendance-absent" />}
                    {student.trend === "improving" && <TrendingUp className="w-3 h-3 text-attendance-present" />}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}