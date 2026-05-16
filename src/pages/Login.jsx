import { BookOpenCheck, Loader2, Moon, ShieldCheck, Sun } from "lucide-react";
import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext.jsx";
import { useTheme } from "@/contexts/ThemeContext.jsx";
import { useToast } from "@/contexts/ToastContext.jsx";

export function Login() {
  const { user, signIn, resetPassword } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("admin@smartattend.edu");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to={location.state?.from?.pathname || "/"} replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await signIn(email, password);
      toast("Signed in securely.");
      navigate("/", { replace: true });
    } catch (error) {
      toast(error.message || "Unable to sign in", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    await resetPassword(email);
    toast("Password reset flow started for this email.");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
        <section className="hidden bg-slate-950 text-white lg:block">
          <div className="flex h-full flex-col justify-between p-10">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-cyan-500">
                <BookOpenCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="text-lg font-bold">SmartAttend</p>
                <p className="text-sm text-slate-300">Faculty-controlled attendance intelligence</p>
              </div>
            </div>
            <div className="max-w-xl">
              <div className="mb-8 inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm">
                Built for real college operations
              </div>
              <h1 className="text-5xl font-bold leading-tight tracking-normal">
                Secure attendance workflows without slowing faculty down.
              </h1>
              <p className="mt-5 text-lg text-slate-300">
                Mark everyone present by default, capture device context, lock records on schedule, and keep admins in control.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {["Role-based access", "2-hour edit lock", "Export-ready reports"].map((item) => (
                <div key={item} className="rounded-lg border border-white/10 bg-white/10 p-4 text-sm font-semibold">
                  <ShieldCheck className="mb-3 h-5 w-5 text-cyan-300" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="grid place-items-center p-4 sm:p-8">
          <div className="absolute right-4 top-4">
            <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>
          <Card className="w-full max-w-md shadow-soft">
            <CardContent className="p-6 sm:p-8">
              <div className="mb-8">
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-lg bg-primary text-primary-foreground lg:hidden">
                  <BookOpenCheck className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-bold">Welcome back</h2>
                <p className="mt-2 text-sm text-muted-foreground">Use demo credentials or connect Firebase Auth in production.</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
                </div>
                <Button className="w-full" disabled={loading}>
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  Sign in
                </Button>
              </form>
              <div className="mt-5 grid gap-2 rounded-lg bg-muted p-3 text-xs text-muted-foreground">
                <button className="text-left hover:text-foreground" onClick={() => { setEmail("admin@smartattend.edu"); setPassword("admin123"); }}>
                  Admin demo: admin@smartattend.edu / admin123
                </button>
                <button className="text-left hover:text-foreground" onClick={() => { setEmail("teacher@smartattend.edu"); setPassword("teacher123"); }}>
                  Teacher demo: teacher@smartattend.edu / teacher123
                </button>
              </div>
              <Button variant="ghost" className="mt-3 w-full" onClick={handleReset}>
                Reset password
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
