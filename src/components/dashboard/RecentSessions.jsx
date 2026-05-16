import { Clock, Lock, Unlock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPercent } from "@/lib/utils";

export function RecentSessions({ sessions }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Attendance Sessions</CardTitle>
        <CardDescription>Latest submissions with lock state and class summary</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {sessions.slice(0, 5).map((session) => {
          const total = session.present + session.absent;
          const percent = total ? (session.present / total) * 100 : 0;
          return (
            <div key={session.id} className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold">{session.subject}</p>
                  <Badge tone={session.locked ? "warning" : "success"}>
                    {session.locked ? <Lock className="mr-1 h-3 w-3" /> : <Unlock className="mr-1 h-3 w-3" />}
                    {session.locked ? "Locked" : "Editable"}
                  </Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {session.classId} • {session.teacherName}
                </p>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div>
                  <p className="font-bold">{formatPercent(percent)}</p>
                  <p className="text-xs text-muted-foreground">Attendance</p>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {session.date}
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
