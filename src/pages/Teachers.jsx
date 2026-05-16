import { Plus, UserCheck } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Input, Label, Select } from "@/components/ui/input";
import { DataTable } from "@/components/ui/table";
import { useToast } from "@/contexts/ToastContext.jsx";
import { classes, subjects } from "@/data/mockData";
import { useCollection } from "@/hooks/useCollection";

const emptyTeacher = {
  name: "",
  email: "",
  subject: "Data Structures",
  assignedClasses: ["CSE-2A"],
  phone: "",
  status: "Active"
};

export function Teachers() {
  const { rows, create, update } = useCollection("teachers");
  const { toast } = useToast();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyTeacher);

  const columns = [
      { accessorKey: "name", header: "Teacher" },
      { accessorKey: "email", header: "Email" },
      { accessorKey: "subject", header: "Subject" },
      {
        accessorKey: "assignedClasses",
        header: "Assigned Classes",
        cell: ({ row }) => (
          <div className="flex flex-wrap gap-1">
            {row.original.assignedClasses?.map((item) => <Badge key={item} tone="info">{item}</Badge>)}
          </div>
        )
      },
      { accessorKey: "phone", header: "Phone" },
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
            <Button variant="ghost" size="sm" onClick={() => toggleStatus(row.original)}>
              {row.original.status === "Active" ? "Deactivate" : "Activate"}
            </Button>
          </div>
        )
      }
    ];

  const openEdit = (teacher) => {
    setEditing(teacher);
    setForm(teacher);
  };

  const toggleStatus = async (teacher) => {
    await update(teacher.id, { ...teacher, status: teacher.status === "Active" ? "Inactive" : "Active" });
    toast("Teacher account status updated.");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = {
      ...form,
      assignedClasses: Array.isArray(form.assignedClasses) ? form.assignedClasses : String(form.assignedClasses).split(",").map((x) => x.trim())
    };
    if (editing?.id) await update(editing.id, payload);
    else await create(payload);
    toast(editing?.id ? "Teacher updated." : "Teacher created.");
    setEditing(null);
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <p className="text-sm font-semibold text-primary">Teacher Management</p>
        <h1 className="mt-1 text-3xl font-bold tracking-normal">Teachers</h1>
        <p className="mt-2 text-muted-foreground">Create faculty accounts, assign subjects and sections, and control active access.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Faculty Directory</CardTitle>
          <CardDescription>{rows.filter((item) => item.status === "Active").length} active teacher accounts</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            data={rows}
            columns={columns}
            searchPlaceholder="Search teacher, email, subject"
            actions={
              <Button onClick={() => { setEditing({}); setForm(emptyTeacher); }}>
                <Plus className="h-4 w-4" />
                Add teacher
              </Button>
            }
          />
        </CardContent>
      </Card>
      <Dialog
        open={Boolean(editing)}
        title={editing?.id ? "Edit teacher" : "Add teacher"}
        description="Teacher records control role permissions and assigned attendance scope."
        onClose={() => setEditing(null)}
        footer={
          <>
            <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
            <Button form="teacher-form">
              <UserCheck className="h-4 w-4" />
              Save teacher
            </Button>
          </>
        }
      >
        <form id="teacher-form" className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
          <Field label="Name" value={form.name} onChange={(value) => setForm({ ...form, name: value })} required />
          <Field label="Email" type="email" value={form.email} onChange={(value) => setForm({ ...form, email: value })} required />
          <div className="space-y-2">
            <Label>Subject</Label>
            <Select value={form.subject} onChange={(event) => setForm({ ...form, subject: event.target.value })}>
              {subjects.map((item) => <option key={item}>{item}</option>)}
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Assigned classes</Label>
            <Select
              multiple
              className="h-24"
              value={form.assignedClasses}
              onChange={(event) => setForm({ ...form, assignedClasses: Array.from(event.target.selectedOptions).map((item) => item.value) })}
            >
              {classes.map((item) => <option key={item.id}>{item.id}</option>)}
            </Select>
          </div>
          <Field label="Phone" value={form.phone} onChange={(value) => setForm({ ...form, phone: value })} />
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
