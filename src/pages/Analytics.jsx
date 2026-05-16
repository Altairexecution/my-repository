import { AlertTriangle, BarChart3, TrendingUp, UsersRound } from "lucide-react";
import { AttendanceTrendChart, SubjectChart } from "@/components/dashboard/Charts.jsx";
import { StatCard } from "@/components/dashboard/StatCard.jsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useCollection } from "@/hooks/useCollection";

export function Analytics() {
  const students = useCollection("students");
  const sessions = useCollection("attendance_sessions");
  const average = Math.round(
    students.rows.reduce((sum, item) => sum + (item.attendancePercent || 0), 0) / Math.max(students.rows.length, 1)
  );
  const risk = students.rows.filter((item) => (item.attendancePercent || 0) < 75).length;

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <p className="text-sm font-semibold text-primary">Analytics</p>
        <h1 className="mt-1 text-3xl font-bold tracking-normal">Attendance intelligence</h1>
        <p className="mt-2 text-muted-foreground">Trends, alerts, class performance, and operational signals for administrators and faculty.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Average Attendance" value={`${average}%`} icon={TrendingUp} tone="emerald" />
        <StatCard title="At-risk Students" value={risk} icon={AlertTriangle} tone="amber" />
        <StatCard title="Sessions Logged" value={sessions.rows.length} icon={BarChart3} tone="primary" />
        <StatCard title="Active Learners" value={students.rows.filter((item) => item.status === "Active").length} icon={UsersRound} tone="cyan" />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <AttendanceTrendChart />
        <SubjectChart />
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Actionable Insights</CardTitle>
          <CardDescription>Signals that help departments intervene early.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          {[
            ["CSE-2A has the strongest weekly consistency", "Stable above 90% for the last three sessions."],
            ["Computer Networks needs attention", "Subject attendance is below institution average."],
            ["Three records are locked", "Only admins can unlock or edit these attendance records."]
          ].map(([title, copy]) => (
            <div key={title} className="rounded-lg border p-4">
              <p className="font-semibold">{title}</p>
              <p className="mt-2 text-sm text-muted-foreground">{copy}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
