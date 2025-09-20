import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { FileDown, Calendar as CalendarIcon, Search, Filter, FileText, Mail } from "lucide-react";
import { format } from "date-fns";

// Mock data - todo: remove mock functionality
const mockReports = [
  {
    id: "1",
    title: "Weekly Attendance Summary",
    type: "attendance",
    class: "Math 101",
    period: "Week 1, Jan 2024",
    generated: "2024-01-08",
    status: "ready",
    size: "2.4 MB"
  },
  {
    id: "2", 
    title: "Monthly Student Performance",
    type: "performance",
    class: "All Classes",
    period: "December 2023",
    generated: "2024-01-01",
    status: "ready", 
    size: "5.1 MB"
  },
  {
    id: "3",
    title: "Absenteeism Analysis",
    type: "analysis",
    class: "Physics 201",
    period: "Dec 2023 - Jan 2024",
    generated: "2024-01-05",
    status: "processing",
    size: "1.8 MB"
  }
];

export default function Reports() {
  const [searchTerm, setSearchTerm] = useState("");
  const [reportType, setReportType] = useState("all");
  const [classFilter, setClassFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState<Date>();
  const [dateTo, setDateTo] = useState<Date>();
  const [isGenerating, setIsGenerating] = useState(false);

  const filteredReports = mockReports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.class.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = reportType === "all" || report.type === reportType;
    const matchesClass = classFilter === "all" || report.class === classFilter;
    return matchesSearch && matchesType && matchesClass;
  });

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    // Simulate report generation
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsGenerating(false);
    console.log("Report generated successfully");
  };

  const handleDownload = (reportId: string) => {
    console.log("Downloading report:", reportId);
    // Simulate CSV download
    const csvContent = `Student Name,Roll Number,Attendance Rate,Status
Alice Johnson,CS001,95%,Present
Bob Smith,CS002,88%,Absent
Carol Davis,CS003,92%,Present`;
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance_report_${reportId}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ready": return "bg-attendance-present/10 text-attendance-present";
      case "processing": return "bg-attendance-late/10 text-attendance-late";
      case "error": return "bg-attendance-absent/10 text-attendance-absent";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <h1 className="text-2xl font-bold">Reports</h1>
          <p className="text-muted-foreground">Generate and download attendance reports.</p>
        </div>
      </div>

      {/* Generate New Report */}
      <Card className="hover-elevate">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Generate New Report
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <Label>Report Type</Label>
              <Select defaultValue="attendance">
                <SelectTrigger data-testid="select-report-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="attendance">Attendance Summary</SelectItem>
                  <SelectItem value="performance">Student Performance</SelectItem>
                  <SelectItem value="analysis">Absenteeism Analysis</SelectItem>
                  <SelectItem value="trends">Attendance Trends</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Class</Label>
              <Select defaultValue="all">
                <SelectTrigger data-testid="select-class">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Classes</SelectItem>
                  <SelectItem value="math101">Math 101</SelectItem>
                  <SelectItem value="physics201">Physics 201</SelectItem>
                  <SelectItem value="chemistry301">Chemistry 301</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Date From</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start text-left font-normal hover-elevate"
                    data-testid="button-date-from"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateFrom ? format(dateFrom, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={dateFrom}
                    onSelect={setDateFrom}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label>Date To</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start text-left font-normal hover-elevate"
                    data-testid="button-date-to"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateTo ? format(dateTo, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={dateTo}
                    onSelect={setDateTo}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="flex gap-2 mt-6">
            <Button 
              onClick={handleGenerateReport}
              disabled={isGenerating}
              className="hover-elevate"
              data-testid="button-generate"
            >
              <FileDown className="w-4 h-4 mr-2" />
              {isGenerating ? "Generating..." : "Generate Report"}
            </Button>
            <Button 
              variant="outline"
              className="hover-elevate"
              data-testid="button-schedule"
            >
              <Mail className="w-4 h-4 mr-2" />
              Schedule Email
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search reports..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              data-testid="input-search"
            />
          </div>
          <div className="flex gap-2">
            <Select value={reportType} onValueChange={setReportType}>
              <SelectTrigger className="w-40" data-testid="select-type-filter">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="attendance">Attendance</SelectItem>
                <SelectItem value="performance">Performance</SelectItem>
                <SelectItem value="analysis">Analysis</SelectItem>
              </SelectContent>
            </Select>

            <Select value={classFilter} onValueChange={setClassFilter}>
              <SelectTrigger className="w-40" data-testid="select-class-filter">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Classes</SelectItem>
                <SelectItem value="Math 101">Math 101</SelectItem>
                <SelectItem value="Physics 201">Physics 201</SelectItem>
                <SelectItem value="Chemistry 301">Chemistry 301</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Reports List */}
      <div className="grid gap-4">
        {filteredReports.map((report) => (
          <Card key={report.id} className="hover-elevate" data-testid={`card-report-${report.id}`}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm mb-1" data-testid={`text-title-${report.id}`}>
                        {report.title}
                      </h3>
                      <div className="flex flex-wrap gap-2 text-xs text-muted-foreground mb-2">
                        <span>Class: {report.class}</span>
                        <span>•</span>
                        <span>Period: {report.period}</span>
                        <span>•</span>
                        <span>Size: {report.size}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Generated: {new Date(report.generated).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Badge 
                    className={getStatusColor(report.status)}
                    data-testid={`badge-status-${report.id}`}
                  >
                    {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                  </Badge>
                  
                  {report.status === "ready" && (
                    <Button 
                      size="sm" 
                      onClick={() => handleDownload(report.id)}
                      className="hover-elevate"
                      data-testid={`button-download-${report.id}`}
                    >
                      <FileDown className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                  )}
                  
                  {report.status === "processing" && (
                    <Button size="sm" variant="outline" disabled>
                      Processing...
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredReports.length === 0 && (
        <Card className="p-8 text-center">
          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No reports found</h3>
          <p className="text-muted-foreground mb-4">
            {searchTerm || reportType !== "all" || classFilter !== "all"
              ? "Try adjusting your search or filters"
              : "Generate your first report to get started"
            }
          </p>
          {!searchTerm && reportType === "all" && classFilter === "all" && (
            <Button onClick={handleGenerateReport} className="hover-elevate">
              <FileDown className="w-4 h-4 mr-2" />
              Generate Report
            </Button>
          )}
        </Card>
      )}
    </div>
  );
}