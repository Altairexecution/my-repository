import { ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function StatCard(props) {
  const { title, value, delta, icon: Icon, tone = "primary" } = props;
  const tones = {
    primary: "bg-primary/12 text-primary",
    emerald: "bg-emerald-500/12 text-emerald-600",
    amber: "bg-amber-500/14 text-amber-600",
    cyan: "bg-cyan-500/12 text-cyan-600",
    rose: "bg-rose-500/12 text-rose-600"
  };

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="mt-3 text-3xl font-bold tracking-normal">{value}</p>
          </div>
          <div className={`grid h-11 w-11 place-items-center rounded-lg ${tones[tone]}`}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
        {delta ? (
          <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-emerald-600">
            <ArrowUpRight className="h-3.5 w-3.5" />
            {delta}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
