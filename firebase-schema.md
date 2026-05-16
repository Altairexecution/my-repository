# SmartAttend - Firestore Database Schema

This document describes the complete Firestore database structure for SmartAttend.

## Collections Overview

### 1. `users`
Stores user account information with roles and permissions.

```javascript
{
  id: "string (uid from Firebase Auth)",
  email: "string",
  name: "string",
  role: "admin" | "teacher", // Role-based access
  department: "string", // For teachers
  subject: "string", // For teachers
  assignedClasses: ["string"], // For teachers
  phone: "string",
  status: "Active" | "Inactive",
  avatar: "string (URL)", // Optional
  createdAt: "timestamp",
  updatedAt: "timestamp",
  lastLogin: "timestamp"
}
```

### 2. `departments`
College departments/faculties.

```javascript
{
  id: "string (auto-generated)",
  name: "string", // e.g., "Computer Science"
  code: "string", // e.g., "CSE"
  hod: "string", // Head of Department name
  hod_id: "string", // Reference to user
  phone: "string",
  email: "string",
  location: "string",
  createdAt: "timestamp"
}
```

### 3. `classes`
Class/section definitions.

```javascript
{
  id: "string", // e.g., "CSE-2A"
  department: "string", // Reference to department
  year: "string", // "1", "2", "3", "4"
  section: "string", // "A", "B", "C", etc.
  strength: "number", // Total strength
  semester: "number",
  startDate: "timestamp",
  endDate: "timestamp",
  active: "boolean",
  createdAt: "timestamp"
}
```

### 4. `students`
Student records with personal information.

```javascript
{
  id: "string (auto-generated)",
  fullName: "string",
  rollNumber: "string", // Unique identifier
  department: "string",
  year: "string",
  section: "string",
  dateOfBirth: "timestamp", // Optional
  email: "string",
  phone: "string",
  address: "string", // Optional
  parentPhone: "string", // Optional
  status: "Active" | "Inactive" | "Graduated",
  attendancePercent: "number", // Calculated field
  totalSessions: "number",
  presentSessions: "number",
  createdAt: "timestamp",
  updatedAt: "timestamp"
}
```

### 5. `teachers`
Teacher/faculty information.

```javascript
{
  id: "string (auto-generated)",
  userId: "string", // Reference to users collection
  name: "string",
  email: "string",
  phone: "string",
  subject: "string",
  department: "string",
  assignedClasses: ["string"], // References to classes
  qualification: "string", // Optional
  experience: "number", // Years
  status: "Active" | "Inactive" | "Leave",
  office: "string", // Office location
  createdAt: "timestamp",
  updatedAt: "timestamp"
}
```

### 6. `attendance_sessions`
Attendance session metadata.

```javascript
{
  id: "string (auto-generated)",
  sessionId: "string", // Unique session identifier
  teacherId: "string", // Reference to teacher
  teacherName: "string",
  department: "string",
  classId: "string", // e.g., "CSE-2A"
  year: "string",
  section: "string",
  subject: "string",
  date: "string", // YYYY-MM-DD format
  timestamp: "timestamp", // Session start time
  submittedAt: "timestamp", // When submitted
  duration: "number", // In seconds
  present: "number",
  absent: "number",
  locked: "boolean", // Locks after 2 hours
  lockedAt: "timestamp", // When locked
  editedAt: "timestamp", // Last edit time
  device: {
    userAgent: "string",
    platform: "string",
    browser: "string",
    ip: "string",
    timezone: "string"
  },
  status: "Submitted" | "Locked" | "Edited",
  createdAt: "timestamp",
  updatedAt: "timestamp"
}
```

### 7. `attendance_records`
Individual student attendance records.

```javascript
{
  id: "string (auto-generated)",
  sessionId: "string", // Reference to session
  studentId: "string",
  studentName: "string",
  rollNumber: "string",
  classId: "string",
  subject: "string",
  date: "string", // YYYY-MM-DD
  status: "Present" | "Absent" | "Leave",
  remarks: "string", // Optional notes
  teacherId: "string",
  createdAt: "timestamp",
  updatedAt: "timestamp"
}
```

### 8. `reports`
Activity logs and audit trails.

```javascript
{
  id: "string (auto-generated)",
  type: "attendance_submitted" | "record_locked" | "record_edited" | "student_added" | "report_generated",
  actorId: "string", // User who performed action
  actorName: "string",
  actorRole: "admin" | "teacher",
  sessionId: "string", // Related session (if applicable)
  studentId: "string", // Related student (if applicable)
  classId: "string",
  subject: "string",
  message: "string", // Human-readable log message
  changes: { // For edit operations
    before: "object",
    after: "object"
  },
  metadata: {
    userAgent: "string",
    ip: "string",
    timestamp: "timestamp"
  },
  createdAt: "timestamp"
}
```

## Indexes

Recommended Firestore indexes for optimal query performance:

### Composite Indexes:

1. **attendance_sessions**
   - department, date (descending)
   - classId, date (descending)
   - teacherId, date (descending)

2. **attendance_records**
   - studentId, date (descending)
   - classId, date (descending)
   - status, date (descending)

3. **students**
   - department, year, section
   - department, status

4. **reports**
   - actorId, createdAt (descending)
   - type, createdAt (descending)

## Data Relationships

```
users (1) ──┬─→ (many) teachers
            └─→ (many) attendance_sessions

departments (1) ──→ (many) classes
                 ├─→ (many) students
                 └─→ (many) teachers

classes (1) ──┬─→ (many) students
              ├─→ (many) attendance_sessions
              └─→ (many) attendance_records

teachers (1) ──→ (many) attendance_sessions

attendance_sessions (1) ──→ (many) attendance_records
                        └─→ (many) reports

students (1) ──→ (many) attendance_records
```

## Calculated Fields

Some fields are calculated/updated during application flow:

### attendance_records `status`
- Determined from attendance_sessions marking
- "Present" by default, "Absent" if explicitly marked

### students `attendancePercent`
- Calculated: `(presentSessions / totalSessions) * 100`
- Updated after each session submission

### attendance_sessions `locked`
- Auto-set to true after 2 hours from submission
- Can only be edited by admin after this

## Sample Queries

### Get all students in a class
```
.where("department", "==", "Computer Science")
.where("year", "==", "2")
.where("section", "==", "A")
```

### Get today's attendance
```
.where("date", "==", "2026-05-15")
.orderBy("submittedAt", "desc")
```

### Get student's attendance records
```
.where("studentId", "==", "student-123")
.orderBy("date", "desc")
```

### Get attendance by teacher
```
.where("teacherId", "==", "teacher-001")
.orderBy("timestamp", "desc")
```

## Data Validation Rules

- Roll number: Must be unique within department
- Email: Must be unique
- Year: 1-4 for engineering, 1-3 for diploma
- Section: A-D typically
- Attendance status: Only "Present", "Absent", or "Leave"
- Phone: Valid format with country code
- Timestamps: Always in ISO 8601 format

## Retention Policy

- Attendance records: Keep indefinitely (7+ years for compliance)
- Reports/Logs: Keep for 2 years minimum
- User accounts: Keep 1 year after deactivation
- Soft delete recommended (status field instead of actual delete)

## Backup Strategy

1. Enable automated backups in Firebase
2. Monthly export of critical collections
3. Test restore procedures quarterly
4. Keep backups in multiple regions

---

For security rules, see `firestore-rules.txt`.
