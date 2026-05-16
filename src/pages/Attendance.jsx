import { AlertTriangle, Check, ClipboardCheck, Loader2, Save, TimerReset, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Input, Label, Select } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext.jsx";
import { useToast } from "@/contexts/ToastContext.jsx";
import { departments, subjects } from "@/data/mockData";
import { useCollection } from "@/hooks/useCollection";
import { createAttendanceSession, hasDuplicateSession } from "@/services/dataService";

const SESSION_SECONDS = 10 * 60;

export function Attendance() {
  const { user } = useAuth();
  const { toast } = useToast();
  const students = useCollection("students");
  const sessions = useCollection("attendance_sessions");
  const [department, setDepartment] = useState("Computer Science");
  const [year, setYear] = useState("2");
  const [section, setSection] = useState("A");
  const [subject, setSubject] = useState(user.subject || "Data Structures");
  const [active, setActive] = useState(false);
  const [remaining, setRemaining] = useState(SESSION_SECONDS);
  const [absentIds, setAbsentIds] = useState([]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const classId = `${departments.find((item) => item.name === department)?.code || "CSE"}-${year}${section}`;
  const roster = useMemo(
    () => students.rows.filter((item) => item.department === department && item.year === year && item.section === section && item.status === "Active"),
    [students.rows, department, year, section]
  );

  useEffect(() => {
    if (!active) return undefined;
    const timer = window.setInterval(() => {
      setRemaining((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          setActive(false);
          toast("Attendance session expired before submission.", "error");
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [active, toast]);

  const startSession = () => {
    const session = makeSession();
    if (hasDuplicateSession(sessions.rows, session)) {
      toast("Duplicate attendance session blocked for this class and subject window.", "error");
      return;
    }
    setAbsentIds([]);
    setRemaining(SESSION_SECONDS);
    setActive(true);
    toast("Attendance session started. All students are present by default.");
  };

  const makeSession = () => {
    const now = new Date();
    return {
      id: `ATT-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}`,
      teacherId: user.id,
      teacherName: user.name,
      subject,
      classId,
      department,
      year,
      section,
      date: now.toISOString().slice(0, 10),
      timestamp: now.toISOString(),
      present: Math.max(roster.length - absentIds.length, 0),
      absent: absentIds.length
    };
  };

  const toggleAbsent = (id) => {
    setAbsentIds((items) => (items.includes(id) ? items.filter((item) => item !== id) : [...items, id]));
  };

  const submitAttendance = async () => {
    setSaving(true);
    try {
      const session = makeSession();
      const records = roster.map((student) => ({
        studentId: student.id,
        studentName: student.fullName,
        rollNumber: student.rollNumber,
        status: absentIds.includes(student.id) ? "Absent" : "Present",
        classId,
        subject,
        teacherId: user.id,
        date: session.date
      }));
      await createAttendanceSession({ session, records, actor: user });
      setActive(false);
      setConfirmOpen(false);
      await sessions.refresh();
      toast("Attendance submitted and audit log stored.");
    } catch (error) {
      toast(error.message || "Unable to submit attendance", "error");
    } finally {
      setSaving(false);
    }
  };

  const minutes = Math.floor(remaining / 60);
  const seconds = String(remaining % 60).padStart(2, "0");

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-primary">Attendance</p>
          <h1 className="mt-1 text-3xl font-bold tracking-normal">Fast session marking</h1>
          <p className="mt-2 text-muted-foreground">Default present workflow with duplicate prevention, device metadata, and expiry controls.</p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border bg-card px-4 py-3">
          <TimerReset className="h-5 w-5 text-primary" />
          <span className="font-semibold">{active ? `${minutes}:${seconds}` : "10:00"}</span>
          <span className="text-sm text-muted-foreground">session timer</span>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Class Selector</CardTitle>
          <CardDescription>Teachers see their assigned classes in production through Firebase role claims.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <FieldSelect label="Department" value={department} onChange={setDepartment} options={departments.map((item) => item.name)} />
          <FieldSelect label="Year" value={year} onChange={setYear} options={["1", "2", "3", "4"]} />
          <FieldSelect label="Section" value={section} onChange={setSection} options={["A", "B", "C"]} />
          <FieldSelect label="Subject" value={subject} onChange={setSubject} options={subjects} />
          <div className="flex items-end">
            <Button className="w-full" onClick={startSession} disabled={active || !roster.length}>
              <ClipboardCheck className="h-4 w-4" />
              Start session
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>{classId} • {subject}</CardTitle>
              <CardDescription>{roster.length} active students. Mark only absent students.</CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge tone="success">{Math.max(roster.length - absentIds.length, 0)} Present</Badge>
              <Badge tone="danger">{absentIds.length} Absent</Badge>
              {active ? <Badge tone="info">Session active</Badge> : <Badge tone="warning">Not started</Badge>}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {roster.length ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {roster.map((student) => {
                const absent = absentIds.includes(student.id);
                return (
                  <button
                    key={student.id}
                    disabled={!active}
                    onClick={() => toggleAbsent(student.id)}
                    className={`flex items-center justify-between rounded-lg border p-4 text-left transition focus-ring ${
                      absent ? "border-red-300 bg-red-500/8" : "bg-card hover:bg-muted/50"
                    } disabled:cursor-not-allowed disabled:opacity-70`}
                  >
                    <div>
                      <p className="font-semibold">{student.fullName}</p>
                      <p className="text-sm text-muted-foreground">{student.rollNumber}</p>
                    </div>
                    <div className={`grid h-9 w-9 place-items-center rounded-full ${absent ? "bg-red-500 text-white" : "bg-emerald-500 text-white"}`}>
                      {absent ? <X className="h-5 w-5" /> : <Check className="h-5 w-5" />}
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">No active students found for this class.</div>
          )}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              Attendance locks after 2 hours. Admins can unlock or edit locked records.
            </div>
            <Button disabled={!active || saving} onClick={() => setConfirmOpen(true)}>
              <Save className="h-4 w-4" />
              Save attendance
            </Button>
          </div>
        </CardContent>
      </Card>
      <Dialog
        open={confirmOpen}
        title="Submit attendance?"
        description="This saves the session with timestamp, device metadata, attendance records, and history logs."
        onClose={() => setConfirmOpen(false)}
        footer={
          <>
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>Cancel</Button>
            <Button onClick={submitAttendance} disabled={saving}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Confirm submit
            </Button>
          </>
        }
      >
        <div className="grid gap-3 text-sm">
          <div className="flex justify-between"><span className="text-muted-foreground">Class</span><span className="font-semibold">{classId}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Subject</span><span className="font-semibold">{subject}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Present</span><span className="font-semibold">{roster.length - absentIds.length}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Absent</span><span className="font-semibold">{absentIds.length}</span></div>
        </div>
      </Dialog>
    </div>
  );
}

function FieldSelect({ label, value, onChange, options }) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((item) => <option key={item}>{item}</option>)}
      </Select>
    </div>
  );
}
