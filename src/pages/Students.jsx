import { Download, Plus, Upload } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Input, Label, Select } from "@/components/ui/input";
import { DataTable } from "@/components/ui/table";
import { useToast } from "@/contexts/ToastContext.jsx";
import { departments } from "@/data/mockData";
import { useCollection } from "@/hooks/useCollection";
import { downloadFile, toCsv } from "@/lib/utils";

const emptyStudent = {
  fullName: "",
  rollNumber: "",
  department: "Computer Science",
  year: "2",
  section: "A",
  phone: "",
  email: "",
  status: "Active",
  attendancePercent: 100
};

export function Students() {
  const { rows, create, update, remove } = useCollection("students");
  const { toast } = useToast();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyStudent);

  const columns = [
      { accessorKey: "rollNumber", header: "Roll No." },
      { accessorKey: "fullName", header: "Student" },
      { accessorKey: "department", header: "Department" },
      { accessorKey: "year", header: "Year" },
      { accessorKey: "section", header: "Section" },
      { accessorKey: "email", header: "Email" },
      {
        accessorKey: "attendancePercent",
        header: "Attendance",
        cell: ({ row }) => `${row.original.attendancePercent || 0}%`
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <Badge tone={row.original.status === "Active" ? "success" : "warning"}>{row.original.status}</Badge>
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => openEdit(row.original)}>Edit</Button>
            <Button variant="ghost" size="sm" onClick={() => handleDelete(row.original.id)}>Delete</Button>
          </div>
        )
      }
    ];

  const openCreate = () => {
    setEditing({});
    setForm(emptyStudent);
  };

  const openEdit = (student) => {
    setEditing(student);
    setForm(student);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this student record?")) return;
    await remove(id);
    toast("Student removed.");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (editing?.id) await update(editing.id, form);
    else await create(form);
    toast(editing?.id ? "Student updated." : "Student added.");
    setEditing(null);
  };

  const exportCsv = () => {
    downloadFile(
      "smartattend-students.csv",
      toCsv(rows, [
        { key: "rollNumber", label: "Roll Number" },
        { key: "fullName", label: "Full Name" },
        { key: "department", label: "Department" },
        { key: "year", label: "Year" },
        { key: "section", label: "Section" },
        { key: "phone", label: "Phone" },
        { key: "email", label: "Email" },
        { key: "status", label: "Status" }
      ]),
      "text/csv;charset=utf-8"
    );
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <p className="text-sm font-semibold text-primary">Student Management</p>
        <h1 className="mt-1 text-3xl font-bold tracking-normal">Students</h1>
        <p className="mt-2 text-muted-foreground">Add, import, filter, update, and export student records.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Student Directory</CardTitle>
          <CardDescription>{rows.length} student records synced with attendance analytics</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            data={rows}
            columns={columns}
            searchPlaceholder="Search name, roll number, department"
            actions={
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" onClick={() => toast("CSV import parser is ready for Firebase storage integration.")}>
                  <Upload className="h-4 w-4" />
                  Import CSV
                </Button>
                <Button variant="outline" onClick={exportCsv}>
                  <Download className="h-4 w-4" />
                  Export CSV
                </Button>
                <Button onClick={openCreate}>
                  <Plus className="h-4 w-4" />
                  Add student
                </Button>
              </div>
            }
          />
        </CardContent>
      </Card>
      <Dialog
        open={Boolean(editing)}
        title={editing?.id ? "Edit student" : "Add student"}
        description="Maintain accurate student identity, class, and contact data."
        onClose={() => setEditing(null)}
        footer={
          <>
            <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
            <Button form="student-form">Save student</Button>
          </>
        }
      >
        <form id="student-form" className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
          <Field label="Full name" value={form.fullName} onChange={(value) => setForm({ ...form, fullName: value })} required />
          <Field label="Roll number" value={form.rollNumber} onChange={(value) => setForm({ ...form, rollNumber: value })} required />
          <div className="space-y-2">
            <Label>Department</Label>
            <Select value={form.department} onChange={(event) => setForm({ ...form, department: event.target.value })}>
              {departments.map((item) => <option key={item.id}>{item.name}</option>)}
            </Select>
          </div>
          <Field label="Year" value={form.year} onChange={(value) => setForm({ ...form, year: value })} required />
          <Field label="Section" value={form.section} onChange={(value) => setForm({ ...form, section: value })} required />
          <Field label="Phone" value={form.phone} onChange={(value) => setForm({ ...form, phone: value })} />
          <Field label="Email" value={form.email} onChange={(value) => setForm({ ...form, email: value })} type="email" />
          <div className="space-y-2">
            <Label>Status</Label>
            <Select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
              <option>Active</option>
              <option>Inactive</option>
            </Select>
          </div>
        </form>
      </Dialog>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", ...props }) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Input type={type} value={value} onChange={(event) => onChange(event.target.value)} {...props} />
    </div>
  );
}
