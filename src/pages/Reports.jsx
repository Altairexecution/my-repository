import { Download, FileText } from "lucide-react";
import jsPDF from "jspdf";
import { useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/table";
import { useToast } from "@/contexts/ToastContext.jsx";
import { useCollection } from "@/hooks/useCollection";
import { downloadFile, formatPercent, toCsv } from "@/lib/utils";

export function Reports() {
  const sessions = useCollection("attendance_sessions");
  const students = useCollection("students");
  const { toast } = useToast();

  const lowAttendance = students.rows.filter((item) => (item.attendancePercent || 0) < 75);
  const columns = useMemo(
    () => [
      { accessorKey: "date", header: "Date" },
      { accessorKey: "classId", header: "Class" },
      { accessorKey: "subject", header: "Subject" },
      { accessorKey: "teacherName", header: "Teacher" },
      { accessorKey: "present", header: "Present" },
      { accessorKey: "absent", header: "Absent" },
      {
        id: "percent",
        header: "Attendance %",
        cell: ({ row }) => {
          const total = row.original.present + row.original.absent;
          return formatPercent(total ? (row.original.present / total) * 100 : 0);
        }
      },
      {
        accessorKey: "locked",
        header: "Lock",
        cell: ({ row }) => <Badge tone={row.original.locked ? "warning" : "success"}>{row.original.locked ? "Locked" : "Editable"}</Badge>
      }
    ],
    []
  );

  const exportCsv = () => {
    downloadFile(
      "smartattend-attendance-report.csv",
      toCsv(sessions.rows, [
        { key: "date", label: "Date" },
        { key: "classId", label: "Class" },
        { key: "subject", label: "Subject" },
        { key: "teacherName", label: "Teacher" },
        { key: "present", label: "Present" },
        { key: "absent", label: "Absent" }
      ]),
      "text/csv;charset=utf-8"
    );
    toast("CSV report downloaded.");
  };

  const exportPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("SmartAttend Attendance Report", 14, 20);
    doc.setFontSize(11);
    sessions.rows.slice(0, 18).forEach((session, index) => {
      const y = 35 + index * 8;
      doc.text(`${session.date} | ${session.classId} | ${session.subject} | Present ${session.present} | Absent ${session.absent}`, 14, y);
    });
    doc.save("smartattend-attendance-report.pdf");
    toast("PDF report downloaded.");
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-primary">Reports</p>
          <h1 className="mt-1 text-3xl font-bold tracking-normal">Attendance reports</h1>
          <p className="mt-2 text-muted-foreground">Daily, student-wise, subject-wise, and monthly report exports.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportCsv}><Download className="h-4 w-4" />Export CSV</Button>
          <Button onClick={exportPdf}><FileText className="h-4 w-4" />Download PDF</Button>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Daily reports</p>
            <p className="mt-2 text-3xl font-bold">{sessions.rows.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Low attendance alerts</p>
            <p className="mt-2 text-3xl font-bold text-amber-600">{lowAttendance.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Export formats</p>
            <p className="mt-2 text-3xl font-bold">PDF / CSV</p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Session Reports</CardTitle>
          <CardDescription>Search and export class, subject, and teacher attendance records.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable data={sessions.rows} columns={columns} searchPlaceholder="Search class, teacher, subject" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Low Attendance Alerts</CardTitle>
          <CardDescription>Students below 75% attendance threshold.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {lowAttendance.length ? lowAttendance.map((student) => (
            <div key={student.id} className="rounded-lg border p-4">
              <p className="font-semibold">{student.fullName}</p>
              <p className="text-sm text-muted-foreground">{student.rollNumber} • {student.department}</p>
              <Badge tone="danger" className="mt-3">{student.attendancePercent}% attendance</Badge>
            </div>
          )) : (
            <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">No low attendance alerts.</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
