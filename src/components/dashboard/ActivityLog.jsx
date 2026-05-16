import { ShieldCheck } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function ActivityLog({ items }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Attendance history logs and report events</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.length ? (
          items.slice(0, 5).map((item) => (
            <div key={item.id} className="flex gap-3">
              <div className="mt-0.5 grid h-8 w-8 place-items-center rounded-full bg-primary/12 text-primary">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-medium">{item.message || item.type}</p>
                <p className="text-xs text-muted-foreground">{item.actorName || "System"} • {item.classId || "All classes"}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
            Activity logs will appear after attendance sessions are submitted.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
