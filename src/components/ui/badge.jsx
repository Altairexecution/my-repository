import { cn } from "@/lib/utils";

const tones = {
  default: "bg-secondary text-secondary-foreground",
  success: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
  warning: "bg-amber-500/14 text-amber-700 dark:text-amber-300",
  danger: "bg-red-500/12 text-red-700 dark:text-red-300",
  info: "bg-cyan-500/12 text-cyan-700 dark:text-cyan-300"
};

export function Badge({ tone = "default", className, ...props }) {
  return <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", tones[tone], className)} {...props} />;
}
