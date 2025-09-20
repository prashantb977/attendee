import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import CameraCapture from "@/components/CameraCapture";
import { Calendar, Clock, Users, Save } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Mock data - todo: remove mock functionality
const mockClasses = [
  { id: "1", name: "Math 101", students: 32, time: "09:00 AM", room: "A-201" },
  { id: "2", name: "Physics 201", students: 28, time: "11:00 AM", room: "B-105" },
  { id: "3", name: "Chemistry 301", students: 25, time: "02:00 PM", room: "C-301" },
];

export default function Attendance() {
  const [selectedClass, setSelectedClass] = useState("");
  const [attendanceSession, setAttendanceSession] = useState<{
    id: string;
    class: string;
    date: string;
    time: string;
    recognizedStudents: number;
  } | null>(null);

  const handleClassSelect = (classId: string) => {
    setSelectedClass(classId);
    const selectedClassData = mockClasses.find(c => c.id === classId);
    if (selectedClassData) {
      setAttendanceSession({
        id: Date.now().toString(),
        class: selectedClassData.name,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        recognizedStudents: 0
      });
    }
  };

  const handleSaveAttendance = () => {
    if (attendanceSession) {
      console.log("Saving attendance session:", attendanceSession);
      alert("Attendance saved successfully!");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <h1 className="text-2xl font-bold">Take Attendance</h1>
          <p className="text-muted-foreground">Use AI face recognition to mark student attendance.</p>
        </div>
        {attendanceSession && (
          <Button 
            onClick={handleSaveAttendance}
            className="hover-elevate"
            data-testid="button-save-attendance"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Attendance
          </Button>
        )}
      </div>

      {/* Class Selection */}
      <Card className="hover-elevate">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Select Class
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Choose Class</label>
              <Select value={selectedClass} onValueChange={handleClassSelect}>
                <SelectTrigger data-testid="select-class">
                  <SelectValue placeholder="Select a class to take attendance" />
                </SelectTrigger>
                <SelectContent>
                  {mockClasses.map((classItem) => (
                    <SelectItem key={classItem.id} value={classItem.id}>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{classItem.name}</span>
                        <Badge variant="secondary" className="text-xs">
                          {classItem.students} students
                        </Badge>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedClass && (
              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-4">
                  <h4 className="font-medium text-sm mb-2">Class Details</h4>
                  {(() => {
                    const classData = mockClasses.find(c => c.id === selectedClass);
                    return classData ? (
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p><span className="font-medium">Class:</span> {classData.name}</p>
                        <p><span className="font-medium">Time:</span> {classData.time}</p>
                        <p><span className="font-medium">Room:</span> {classData.room}</p>
                        <p><span className="font-medium">Students:</span> {classData.students}</p>
                      </div>
                    ) : null;
                  })()}
                </CardContent>
              </Card>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Session Info */}
      {attendanceSession && (
        <Card className="border-primary/20 bg-primary/5 hover-elevate">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Clock className="w-5 h-5" />
              Attendance Session Active
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div>
                <p className="text-sm font-medium">Class</p>
                <p className="text-xs text-muted-foreground">{attendanceSession.class}</p>
              </div>
              <div>
                <p className="text-sm font-medium">Date</p>
                <p className="text-xs text-muted-foreground">{attendanceSession.date}</p>
              </div>
              <div>
                <p className="text-sm font-medium">Started</p>
                <p className="text-xs text-muted-foreground">{attendanceSession.time}</p>
              </div>
              <div>
                <p className="text-sm font-medium">Recognized</p>
                <p className="text-xs text-muted-foreground">
                  {attendanceSession.recognizedStudents} students
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Camera Capture */}
      {selectedClass ? (
        <CameraCapture />
      ) : (
        <Card className="p-8 text-center">
          <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Select a class to begin</h3>
          <p className="text-muted-foreground">
            Choose a class from the dropdown above to start taking attendance.
          </p>
        </Card>
      )}

      {/* Instructions */}
      <Card className="bg-muted/30 hover-elevate">
        <CardHeader>
          <CardTitle className="text-base">How it works</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-sm font-bold text-primary">1</span>
              </div>
              <h4 className="font-medium text-sm mb-1">Select Class</h4>
              <p className="text-xs text-muted-foreground">Choose the class you want to take attendance for</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-sm font-bold text-primary">2</span>
              </div>
              <h4 className="font-medium text-sm mb-1">Upload Photo</h4>
              <p className="text-xs text-muted-foreground">Take or upload a classroom photo with students</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-sm font-bold text-primary">3</span>
              </div>
              <h4 className="font-medium text-sm mb-1">AI Recognition</h4>
              <p className="text-xs text-muted-foreground">AI automatically recognizes and marks attendance</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}