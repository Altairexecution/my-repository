import { BookOpenCheck, GraduationCap, TrendingUp, UserRoundCog, UsersRound } from "lucide-react";
import { ActivityLog } from "@/components/dashboard/ActivityLog.jsx";
import { AttendanceTrendChart, SubjectChart } from "@/components/dashboard/Charts.jsx";
import { RecentSessions } from "@/components/dashboard/RecentSessions.jsx";
import { StatCard } from "@/components/dashboard/StatCard.jsx";
import { useCollection } from "@/hooks/useCollection";

export function AdminDashboard() {
  const students = useCollection("students");
  const teachers = useCollection("teachers");
  const classes = useCollection("classes");
  const sessions = useCollection("attendance_sessions");
  const reports = useCollection("reports");
  const latest = sessions.rows[0];
  const todayAttendance = latest ? Math.round((latest.present / (latest.present + latest.absent)) * 100) : 0;
  const average = Math.round(
    students.rows.reduce((sum, item) => sum + (item.attendancePercent || 0), 0) / Math.max(students.rows.length, 1)
  );

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <p className="text-sm font-semibold text-primary">Admin Dashboard</p>
        <h1 className="mt-1 text-3xl font-bold tracking-normal">Institution overview</h1>
        <p className="mt-2 text-muted-foreground">Monitor live attendance, faculty activity, students, reports, and security locks.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard title="Total Students" value={students.rows.length} delta="+12 this month" icon={GraduationCap} tone="primary" />
        <StatCard title="Total Teachers" value={teachers.rows.length} delta="+3 active" icon={UserRoundCog} tone="cyan" />
        <StatCard title="Attendance Today" value={`${todayAttendance}%`} delta="Latest session" icon={BookOpenCheck} tone="emerald" />
        <StatCard title="Active Classes" value={classes.rows.filter((item) => item.active).length} icon={UsersRound} tone="amber" />
        <StatCard title="Average Attendance" value={`${average}%`} delta="+4.2% vs Apr" icon={TrendingUp} tone="rose" />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <AttendanceTrendChart />
        <SubjectChart />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <RecentSessions sessions={sessions.rows} />
        <ActivityLog items={reports.rows} />
      </div>
    </div>
  );
}
