import AttendanceCard from '../AttendanceCard';

export default function AttendanceCardExample() {
  const mockStats = {
    total: 32,
    present: 28,
    absent: 3,
    late: 1
  };

  return <AttendanceCard title="Today's Attendance" stats={mockStats} />;
}