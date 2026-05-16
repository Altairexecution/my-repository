import { Database, KeyRound, Lock, RotateCcw, ShieldCheck, UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label, Select } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext.jsx";
import { useToast } from "@/contexts/ToastContext.jsx";
import { hasFirebaseConfig } from "@/lib/firebase";
import { localStore } from "@/services/storage";

export function Settings() {
  const { user, resetPassword } = useAuth();
  const { toast } = useToast();

  const resetDemo = () => {
    localStore.reset();
    toast("Demo data restored.");
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <p className="text-sm font-semibold text-primary">Settings</p>
        <h1 className="mt-1 text-3xl font-bold tracking-normal">Profile and system controls</h1>
        <p className="mt-2 text-muted-foreground">Manage profile settings, security defaults, Firebase status, and data tools.</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Your account identity and notification preferences.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input value={user.name} readOnly />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input value={user.email} readOnly />
            </div>
            <div className="space-y-2">
              <Label>Role</Label>
              <Input value={user.role} readOnly className="capitalize" />
            </div>
            <Button variant="outline" onClick={async () => { await resetPassword(user.email); toast("Password reset sent."); }}>
              <KeyRound className="h-4 w-4" />
              Reset password
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Attendance Security</CardTitle>
            <CardDescription>Production safeguards used by SmartAttend sessions.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            {[
              [ShieldCheck, "Role-based protected routes", "Admin and teacher workflows are separated in the UI and Firestore rules."],
              [Lock, "2-hour edit lock", "Locked sessions require admin access before modification."],
              [Database, "Audit metadata", "Device, browser, timestamp, and actor details are stored with submissions."],
              [UserCog, "Faculty scope", "Teachers operate only within assigned class and subject mappings."]
            ].map((item) => (
              <div key={item[1]} className="rounded-lg border p-4">
                {(() => {
                  const SettingIcon = item[0];
                  return <SettingIcon className="mb-3 h-5 w-5 text-primary" />;
                })()}
                <p className="font-semibold">{item[1]}</p>
                <p className="mt-2 text-sm text-muted-foreground">{item[2]}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>System Configuration</CardTitle>
          <CardDescription>Firebase, attendance expiry, and institution defaults.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label>Firebase mode</Label>
            <Input readOnly value={hasFirebaseConfig ? "Connected" : "Demo local storage"} />
          </div>
          <div className="space-y-2">
            <Label>Attendance expiry</Label>
            <Select defaultValue="10">
              <option value="10">10 minutes</option>
              <option value="15">15 minutes</option>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Edit lock window</Label>
            <Select defaultValue="2">
              <option value="2">2 hours</option>
              <option value="4">4 hours</option>
            </Select>
          </div>
          <div className="md:col-span-3">
            <Button variant="outline" onClick={resetDemo}>
              <RotateCcw className="h-4 w-4" />
              Restore demo data
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
