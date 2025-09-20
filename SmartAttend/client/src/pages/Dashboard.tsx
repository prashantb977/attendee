import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import AttendanceCard from "@/components/AttendanceCard";
import AttendanceChart from "@/components/AttendanceChart";
import { Calendar, Clock, TrendingUp, Users, Camera, FileDown } from "lucide-react";

// Mock data - todo: remove mock functionality
const mockStats = {
  today: { total: 32, present: 28, absent: 3, late: 1 },
  thisWeek: { total: 160, present: 142, absent: 15, late: 3 },
  thisMonth: { total: 640, present: 580, absent: 45, late: 15 }
};

const mockChartData = [
  { date: "Mon", present: 30, absent: 2, late: 0 },
  { date: "Tue", present: 28, absent: 3, late: 1 },
  { date: "Wed", present: 31, absent: 1, late: 0 },
  { date: "Thu", present: 29, absent: 2, late: 1 },
  { date: "Fri", present: 27, absent: 4, late: 1 },
];

const recentActivity = [
  { id: 1, action: "Attendance taken", class: "Math 101", time: "2 hours ago", status: "completed" },
  { id: 2, action: "Report generated", class: "Physics 201", time: "4 hours ago", status: "completed" },
  { id: 3, action: "New student added", class: "Chemistry 301", time: "1 day ago", status: "completed" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your attendance overview.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button data-testid="button-take-attendance" className="hover-elevate">
            <Camera className="w-4 h-4 mr-2" />
            Take Attendance
          </Button>
          <Button variant="outline" data-testid="button-export" className="hover-elevate">
            <FileDown className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <AttendanceCard 
          title="Today's Attendance" 
          stats={mockStats.today}
          data-testid="card-today"
        />
        <AttendanceCard 
          title="This Week" 
          stats={mockStats.thisWeek}
          data-testid="card-week"
        />
        <AttendanceCard 
          title="This Month" 
          stats={mockStats.thisMonth}
          data-testid="card-month"
        />
      </div>

      {/* Charts and Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <AttendanceChart 
          data={mockChartData} 
          title="Weekly Attendance Trend"
        />
        
        {/* Recent Activity */}
        <Card className="hover-elevate">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div 
                  key={activity.id} 
                  className="flex items-center justify-between p-3 rounded-lg border hover-elevate"
                  data-testid={`activity-${activity.id}`}
                >
                  <div>
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.class}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary" className="mb-1">
                      Completed
                    </Badge>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="hover-elevate">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">245</p>
                <p className="text-xs text-muted-foreground">Total Students</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-attendance-present/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-attendance-present" />
              </div>
              <div>
                <p className="text-2xl font-bold">92%</p>
                <p className="text-xs text-muted-foreground">Avg Attendance</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-chart-3/10 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-chart-3" />
              </div>
              <div>
                <p className="text-2xl font-bold">28</p>
                <p className="text-xs text-muted-foreground">Active Classes</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-chart-5/10 rounded-lg flex items-center justify-center">
                <FileDown className="w-5 h-5 text-chart-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">156</p>
                <p className="text-xs text-muted-foreground">Reports Generated</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}