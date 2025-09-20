import StudentCard from '../StudentCard';

export default function StudentCardExample() {
  const mockStudent = {
    id: "1",
    name: "Alice Johnson", 
    rollNumber: "CS001",
    email: "alice.johnson@student.edu",
    attendanceRate: 95,
    status: "present" as const,
  };

  return (
    <StudentCard 
      student={mockStudent}
      onEdit={(student) => console.log("Edit student:", student)}
      onDelete={(student) => console.log("Delete student:", student)}
    />
  );
}