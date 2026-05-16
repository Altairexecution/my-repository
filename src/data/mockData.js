export const demoUsers = [
  {
    id: "admin-001",
    name: "Aarav Mehta",
    email: "admin@smartattend.edu",
    password: "admin123",
    role: "admin",
    department: "Administration",
    status: "Active"
  },
  {
    id: "teacher-001",
    name: "Dr. Kavya Rao",
    email: "teacher@smartattend.edu",
    password: "teacher123",
    role: "teacher",
    department: "Computer Science",
    subject: "Data Structures",
    assignedClasses: ["CSE-2A", "CSE-3B"],
    phone: "+91 98765 43210",
    status: "Active"
  }
];

export const departments = [
  { id: "cse", name: "Computer Science", code: "CSE", hod: "Dr. Kavya Rao" },
  { id: "ece", name: "Electronics", code: "ECE", hod: "Prof. Neeraj Shah" },
  { id: "me", name: "Mechanical", code: "ME", hod: "Prof. Ira Menon" }
];

export const classes = [
  { id: "CSE-2A", department: "Computer Science", year: "2", section: "A", strength: 48, active: true },
  { id: "CSE-3B", department: "Computer Science", year: "3", section: "B", strength: 44, active: true },
  { id: "ECE-1A", department: "Electronics", year: "1", section: "A", strength: 52, active: true },
  { id: "ME-4A", department: "Mechanical", year: "4", section: "A", strength: 37, active: true }
];

export const subjects = [
  "Data Structures",
  "Database Systems",
  "Computer Networks",
  "Digital Electronics",
  "Thermodynamics"
];

export const students = [
  ["Aditi Sharma", "CSE2201", "Computer Science", "2", "A", "+91 90000 10001", "aditi@college.edu", "Active"],
  ["Rahul Verma", "CSE2202", "Computer Science", "2", "A", "+91 90000 10002", "rahul@college.edu", "Active"],
  ["Nisha Kapoor", "CSE2203", "Computer Science", "2", "A", "+91 90000 10003", "nisha@college.edu", "Active"],
  ["Kabir Khan", "CSE2204", "Computer Science", "2", "A", "+91 90000 10004", "kabir@college.edu", "Active"],
  ["Maya Iyer", "CSE2205", "Computer Science", "2", "A", "+91 90000 10005", "maya@college.edu", "Active"],
  ["Arjun Nair", "CSE2206", "Computer Science", "2", "A", "+91 90000 10006", "arjun@college.edu", "Active"],
  ["Tara Das", "CSE3301", "Computer Science", "3", "B", "+91 90000 10007", "tara@college.edu", "Active"],
  ["Dev Patel", "CSE3302", "Computer Science", "3", "B", "+91 90000 10008", "dev@college.edu", "Active"],
  ["Sana Ali", "ECE1101", "Electronics", "1", "A", "+91 90000 10009", "sana@college.edu", "Active"],
  ["Ishaan Roy", "ME4401", "Mechanical", "4", "A", "+91 90000 10010", "ishaan@college.edu", "Inactive"]
].map(([fullName, rollNumber, department, year, section, phone, email, status], index) => ({
  id: `student-${index + 1}`,
  fullName,
  rollNumber,
  department,
  year,
  section,
  phone,
  email,
  status,
  attendancePercent: 72 + ((index * 4) % 25)
}));

export const teachers = [
  {
    id: "teacher-001",
    name: "Dr. Kavya Rao",
    email: "teacher@smartattend.edu",
    subject: "Data Structures",
    assignedClasses: ["CSE-2A", "CSE-3B"],
    phone: "+91 98765 43210",
    status: "Active"
  },
  {
    id: "teacher-002",
    name: "Prof. Neeraj Shah",
    email: "neeraj@smartattend.edu",
    subject: "Digital Electronics",
    assignedClasses: ["ECE-1A"],
    phone: "+91 98765 43211",
    status: "Active"
  },
  {
    id: "teacher-003",
    name: "Prof. Ira Menon",
    email: "ira@smartattend.edu",
    subject: "Thermodynamics",
    assignedClasses: ["ME-4A"],
    phone: "+91 98765 43212",
    status: "Inactive"
  }
];

export const attendanceSessions = [
  {
    id: "ATT-20260515-1015",
    teacherId: "teacher-001",
    teacherName: "Dr. Kavya Rao",
    subject: "Data Structures",
    classId: "CSE-2A",
    department: "Computer Science",
    year: "2",
    section: "A",
    date: "2026-05-15",
    timestamp: "2026-05-15T10:15:00+05:30",
    present: 45,
    absent: 3,
    locked: false
  },
  {
    id: "ATT-20260514-0900",
    teacherId: "teacher-002",
    teacherName: "Prof. Neeraj Shah",
    subject: "Digital Electronics",
    classId: "ECE-1A",
    department: "Electronics",
    year: "1",
    section: "A",
    date: "2026-05-14",
    timestamp: "2026-05-14T09:00:00+05:30",
    present: 49,
    absent: 3,
    locked: true
  }
];

export const trendData = [
  { month: "Jan", attendance: 84 },
  { month: "Feb", attendance: 87 },
  { month: "Mar", attendance: 82 },
  { month: "Apr", attendance: 89 },
  { month: "May", attendance: 91 },
  { month: "Jun", attendance: 88 }
];

export const subjectData = [
  { subject: "DS", attendance: 92 },
  { subject: "DBMS", attendance: 86 },
  { subject: "CN", attendance: 79 },
  { subject: "DE", attendance: 88 },
  { subject: "Thermo", attendance: 74 }
];

export const mockAttendanceData = [
  { date: "Mon", attendance: 85, sessions: 8 },
  { date: "Tue", attendance: 88, sessions: 10 },
  { date: "Wed", attendance: 82, sessions: 9 },
  { date: "Thu", attendance: 91, sessions: 11 },
  { date: "Fri", attendance: 87, sessions: 8 },
  { date: "Sat", attendance: 79, sessions: 4 },
  { date: "Sun", attendance: 0, sessions: 0 }
];

export const mockRecentSessions = [
  {
    id: "SESSION-001",
    subject: "Data Structures",
    class: "CSE-2A",
    teacher: "Dr. Kavya Rao",
    date: "2026-05-15",
    time: "10:15 AM",
    present: 45,
    absent: 3,
    status: "Submitted"
  },
  {
    id: "SESSION-002",
    subject: "Digital Electronics",
    class: "ECE-1A",
    teacher: "Prof. Neeraj Shah",
    date: "2026-05-14",
    time: "09:00 AM",
    present: 49,
    absent: 3,
    status: "Locked"
  },
  {
    id: "SESSION-003",
    subject: "Data Structures",
    class: "CSE-3B",
    teacher: "Dr. Kavya Rao",
    date: "2026-05-14",
    time: "02:30 PM",
    present: 41,
    absent: 3,
    status: "Editable"
  }
];

export const mockActivityLog = [
  {
    id: "LOG-001",
    action: "Attendance submitted",
    details: "Dr. Kavya Rao submitted CSE-2A attendance",
    timestamp: "2 hours ago",
    icon: "check",
    color: "green"
  },
  {
    id: "LOG-002",
    action: "Record locked",
    details: "Attendance locked after 2-hour edit window",
    timestamp: "4 hours ago",
    icon: "lock",
    color: "yellow"
  },
  {
    id: "LOG-003",
    action: "Report generated",
    details: "Monthly attendance report exported",
    timestamp: "1 day ago",
    icon: "file",
    color: "blue"
  },
  {
    id: "LOG-004",
    action: "Student added",
    details: "New student added to database",
    timestamp: "2 days ago",
    icon: "user",
    color: "purple"
  }
];
