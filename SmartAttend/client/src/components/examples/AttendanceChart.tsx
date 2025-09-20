import AttendanceChart from '../AttendanceChart';

export default function AttendanceChartExample() {
  const mockData = [
    { date: "Mon", present: 30, absent: 2, late: 0 },
    { date: "Tue", present: 28, absent: 3, late: 1 },
    { date: "Wed", present: 31, absent: 1, late: 0 },
    { date: "Thu", present: 29, absent: 2, late: 1 },
    { date: "Fri", present: 27, absent: 4, late: 1 },
  ];

  return <AttendanceChart data={mockData} title="Weekly Attendance Trend" />;
}