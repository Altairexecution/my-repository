import { BookOpenCheck, CalendarClock, ClipboardCheck, GraduationCap, TimerReset } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ActivityLog } from "@/components/dashboard/ActivityLog.jsx";
import { AttendanceTrendChart } from "@/components/dashboard/Charts.jsx";
import { RecentSessions } from "@/components/dashboard/RecentSessions.jsx";
import { StatCard } from "@/components/dashboard/StatCard.jsx";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext.jsx";
import { useCollection } from "@/hooks/useCollection";

export function TeacherDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const sessions = useCollection("attendance_sessions");
  const reports = useCollection("reports");
  const teacherSessions = sessions.rows.filter((item) => item.teacherId === user.id || item.teacherName === user.name);

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-primary">Teacher Dashboard</p>
          <h1 className="mt-1 text-3xl font-bold tracking-normal">Good to see you, {user.name}</h1>
          <p className="mt-2 text-muted-foreground">Start fast attendance sessions, review recent submissions, and export class reports.</p>
        </div>
        <Button onClick={() => navigate("/attendance")}>
          <BookOpenCheck className="h-4 w-4" />
          Start attendance
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Assigned Classes" value={user.assignedClasses?.length || 2} icon={GraduationCap} tone="primary" />
        <StatCard title="Sessions This Month" value={teacherSessions.length || 8} delta="+2 this week" icon={ClipboardCheck} tone="emerald" />
        <StatCard title="Edit Window" value="2 hrs" icon={TimerReset} tone="amber" />
        <StatCard title="Next Class" value="10:30" icon={CalendarClock} tone="cyan" />
      </div>
      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <CardHeader>
            <CardTitle>Assigned Workload</CardTitle>
            <CardDescription>Classes and subjects mapped to your account</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {(user.assignedClasses || ["CSE-2A", "CSE-3B"]).map((classId) => (
              <div key={classId} className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <p className="font-semibold">{classId}</p>
                  <p className="text-sm text-muted-foreground">{user.subject || "Data Structures"}</p>
                </div>
                <Badge tone="success">Active</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
        <AttendanceTrendChart />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <RecentSessions sessions={teacherSessions.length ? teacherSessions : sessions.rows} />
        <ActivityLog items={reports.rows.filter((item) => item.actorId === user.id)} />
      </div>
    </div>
  );
}
