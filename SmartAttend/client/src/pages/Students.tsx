import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StudentCard from "@/components/StudentCard";
import { Plus, Search, Filter, Users } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Mock data - todo: remove mock functionality
const mockStudents = [
  {
    id: "1",
    name: "Alice Johnson",
    rollNumber: "CS001",
    email: "alice.johnson@student.edu",
    attendanceRate: 95,
    status: "present" as const,
  },
  {
    id: "2", 
    name: "Bob Smith",
    rollNumber: "CS002",
    email: "bob.smith@student.edu",
    attendanceRate: 88,
    status: "absent" as const,
  },
  {
    id: "3",
    name: "Carol Davis",
    rollNumber: "CS003", 
    email: "carol.davis@student.edu",
    attendanceRate: 92,
    status: "present" as const,
  },
  {
    id: "4",
    name: "David Wilson",
    rollNumber: "CS004",
    email: "david.wilson@student.edu", 
    attendanceRate: 85,
    status: "late" as const,
  },
  {
    id: "5",
    name: "Eva Brown",
    rollNumber: "CS005",
    email: "eva.brown@student.edu",
    attendanceRate: 97,
    status: "present" as const,
  },
  {
    id: "6",
    name: "Frank Miller",
    rollNumber: "CS006",
    email: "frank.miller@student.edu",
    attendanceRate: 79,
    status: "absent" as const,
  }
];

export default function Students() {
  const [students, setStudents] = useState(mockStudents);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newStudent, setNewStudent] = useState({
    name: "",
    rollNumber: "",
    email: "",
  });

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || student.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddStudent = () => {
    const student = {
      id: Date.now().toString(),
      ...newStudent,
      attendanceRate: 100,
      status: "present" as const,
    };
    setStudents([...students, student]);
    setNewStudent({ name: "", rollNumber: "", email: "" });
    setIsAddDialogOpen(false);
    console.log("Student added:", student);
  };

  const handleEditStudent = (student: typeof mockStudents[0]) => {
    console.log("Edit student:", student);
  };

  const handleDeleteStudent = (student: typeof mockStudents[0]) => {
    setStudents(students.filter(s => s.id !== student.id));
    console.log("Delete student:", student);
  };

  const statusCounts = {
    total: students.length,
    present: students.filter(s => s.status === "present").length,
    absent: students.filter(s => s.status === "absent").length,
    late: students.filter(s => s.status === "late").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <h1 className="text-2xl font-bold">Students</h1>
          <p className="text-muted-foreground">Manage student profiles and attendance records.</p>
        </div>
        
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-student" className="hover-elevate">
              <Plus className="w-4 h-4 mr-2" />
              Add Student
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Student</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Enter student name"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                  data-testid="input-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="roll">Roll Number</Label>
                <Input
                  id="roll"
                  placeholder="Enter roll number"
                  value={newStudent.rollNumber}
                  onChange={(e) => setNewStudent({...newStudent, rollNumber: e.target.value})}
                  data-testid="input-roll"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter email address"
                  value={newStudent.email}
                  onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
                  data-testid="input-email"
                />
              </div>
              <div className="flex gap-2 pt-4">
                <Button 
                  onClick={handleAddStudent}
                  disabled={!newStudent.name || !newStudent.rollNumber || !newStudent.email}
                  className="flex-1 hover-elevate"
                  data-testid="button-save"
                >
                  Add Student
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setIsAddDialogOpen(false)}
                  className="hover-elevate"
                  data-testid="button-cancel"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="hover-elevate">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{statusCounts.total}</p>
                <p className="text-xs text-muted-foreground">Total Students</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="hover-elevate">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-attendance-present/10 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-attendance-present rounded-full"></div>
              </div>
              <div>
                <p className="text-2xl font-bold text-attendance-present">{statusCounts.present}</p>
                <p className="text-xs text-muted-foreground">Present</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="hover-elevate">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-attendance-absent/10 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-attendance-absent rounded-full"></div>
              </div>
              <div>
                <p className="text-2xl font-bold text-attendance-absent">{statusCounts.absent}</p>
                <p className="text-xs text-muted-foreground">Absent</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="hover-elevate">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-attendance-late/10 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-attendance-late rounded-full"></div>
              </div>
              <div>
                <p className="text-2xl font-bold text-attendance-late">{statusCounts.late}</p>
                <p className="text-xs text-muted-foreground">Late</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search students by name, roll number, or email..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              data-testid="input-search"
            />
          </div>
          <div className="flex gap-2">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40" data-testid="select-filter">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="present">Present</SelectItem>
                <SelectItem value="absent">Absent</SelectItem>
                <SelectItem value="late">Late</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        {/* Active Filters */}
        <div className="flex gap-2 mt-3 flex-wrap">
          {searchTerm && (
            <Badge variant="secondary" className="hover-elevate">
              Search: {searchTerm}
              <button 
                onClick={() => setSearchTerm("")}
                className="ml-2 hover:text-destructive"
              >×</button>
            </Badge>
          )}
          {statusFilter !== "all" && (
            <Badge variant="secondary" className="hover-elevate">
              Status: {statusFilter}
              <button 
                onClick={() => setStatusFilter("all")}
                className="ml-2 hover:text-destructive"
              >×</button>
            </Badge>
          )}
        </div>
      </Card>

      {/* Students Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredStudents.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            onEdit={handleEditStudent}
            onDelete={handleDeleteStudent}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredStudents.length === 0 && (
        <Card className="p-8 text-center">
          <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No students found</h3>
          <p className="text-muted-foreground mb-4">
            {searchTerm || statusFilter !== "all" 
              ? "Try adjusting your search or filters" 
              : "Get started by adding your first student"
            }
          </p>
          {!searchTerm && statusFilter === "all" && (
            <Button onClick={() => setIsAddDialogOpen(true)} className="hover-elevate">
              <Plus className="w-4 h-4 mr-2" />
              Add Student
            </Button>
          )}
        </Card>
      )}
    </div>
  );
}