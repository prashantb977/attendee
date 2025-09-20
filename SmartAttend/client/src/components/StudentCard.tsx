import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Mail, Edit, MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

interface Student {
  id: string;
  name: string;
  rollNumber: string;
  email: string;
  profilePhoto?: string;
  attendanceRate: number;
  status: "present" | "absent" | "late";
}

interface StudentCardProps {
  student: Student;
  onEdit?: (student: Student) => void;
  onDelete?: (student: Student) => void;
}

export default function StudentCard({ student, onEdit, onDelete }: StudentCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "present": return "bg-attendance-present/10 text-attendance-present";
      case "absent": return "bg-attendance-absent/10 text-attendance-absent";
      case "late": return "bg-attendance-late/10 text-attendance-late";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className="hover-elevate" data-testid={`card-student-${student.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3 flex-1">
            <Avatar className="h-12 w-12">
              <AvatarImage src={student.profilePhoto} alt={student.name} />
              <AvatarFallback className="text-sm font-medium">
                {student.name.split(' ').map(n => n[0]).join('').toUpperCase()}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-sm truncate" data-testid={`text-name-${student.id}`}>
                {student.name}
              </h3>
              <p className="text-xs text-muted-foreground mb-1" data-testid={`text-roll-${student.id}`}>
                Roll: {student.rollNumber}
              </p>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                <Mail className="h-3 w-3" />
                <span className="truncate">{student.email}</span>
              </div>
              
              <div className="flex items-center gap-2 flex-wrap">
                <Badge 
                  variant="secondary" 
                  className={getStatusColor(student.status)}
                  data-testid={`badge-status-${student.id}`}
                >
                  {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {student.attendanceRate}% attendance
                </span>
              </div>
            </div>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 hover-elevate"
                data-testid={`button-menu-${student.id}`}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem 
                onClick={() => onEdit?.(student)}
                data-testid={`button-edit-${student.id}`}
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit Student
              </DropdownMenuItem>
              <DropdownMenuItem 
                className="text-destructive"
                onClick={() => onDelete?.(student)}
                data-testid={`button-delete-${student.id}`}
              >
                Remove Student
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  );
}