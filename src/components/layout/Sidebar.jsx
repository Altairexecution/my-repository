import {
  BarChart3,
  BookOpenCheck,
  GraduationCap,
  LayoutDashboard,
  LineChart,
  Settings,
  UserRoundCog,
  UsersRound,
  X
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext.jsx";

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard, roles: ["admin", "teacher"] },
  { label: "Students", href: "/students", icon: GraduationCap, roles: ["admin"] },
  { label: "Teachers", href: "/teachers", icon: UserRoundCog, roles: ["admin"] },
  { label: "Attendance", href: "/attendance", icon: BookOpenCheck, roles: ["admin", "teacher"] },
  { label: "Reports", href: "/reports", icon: BarChart3, roles: ["admin", "teacher"] },
  { label: "Analytics", href: "/analytics", icon: LineChart, roles: ["admin", "teacher"] },
  { label: "Settings", href: "/settings", icon: Settings, roles: ["admin", "teacher"] }
];

export function Sidebar({ open, onClose }) {
  const { user } = useAuth();
  const items = navItems.filter((item) => item.roles.includes(user?.role));

  return (
    <>
      <div className={cn("fixed inset-0 z-30 bg-slate-950/40 lg:hidden", open ? "block" : "hidden")} onClick={onClose} />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r bg-card transition-transform lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b px-5">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-primary-foreground">
              <UsersRound className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-bold">{import.meta.env.VITE_APP_NAME || "SmartAttend"}</p>
              <p className="text-xs text-muted-foreground">College attendance suite</p>
            </div>
          </div>
          <button className="rounded-md p-1 hover:bg-muted lg:hidden" onClick={onClose} aria-label="Close navigation">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-5">
          {items.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground",
                  isActive && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                )
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t p-4">
          <div className="rounded-lg bg-muted p-3">
            <p className="text-sm font-semibold">{user?.name}</p>
            <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
          </div>
        </div>
      </aside>
    </>
  );
}
