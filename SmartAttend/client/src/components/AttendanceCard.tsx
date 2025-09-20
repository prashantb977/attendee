import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, UserCheck, UserX, Clock } from "lucide-react";

interface AttendanceStats {
  total: number;
  present: number;
  absent: number;
  late: number;
}

interface AttendanceCardProps {
  title: string;
  stats: AttendanceStats;
  className?: string;
}

export default function AttendanceCard({ title, stats, className }: AttendanceCardProps) {
  const presentPercent = Math.round((stats.present / stats.total) * 100);

  return (
    <Card className={`hover-elevate ${className || ""}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Users className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{presentPercent}%</div>
        <p className="text-xs text-muted-foreground">attendance rate</p>
        
        <div className="flex gap-2 mt-4 flex-wrap">
          <Badge 
            variant="secondary" 
            className="bg-attendance-present/10 text-attendance-present hover:bg-attendance-present/20"
            data-testid="badge-present"
          >
            <UserCheck className="w-3 h-3 mr-1" />
            {stats.present} Present
          </Badge>
          
          <Badge 
            variant="secondary" 
            className="bg-attendance-absent/10 text-attendance-absent hover:bg-attendance-absent/20"
            data-testid="badge-absent"
          >
            <UserX className="w-3 h-3 mr-1" />
            {stats.absent} Absent
          </Badge>
          
          {stats.late > 0 && (
            <Badge 
              variant="secondary" 
              className="bg-attendance-late/10 text-attendance-late hover:bg-attendance-late/20"
              data-testid="badge-late"
            >
              <Clock className="w-3 h-3 mr-1" />
              {stats.late} Late
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}