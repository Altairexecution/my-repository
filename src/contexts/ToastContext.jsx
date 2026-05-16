import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { CheckCircle2, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const toast = useCallback((message, variant = "success") => {
    const id = crypto.randomUUID();
    setToasts((items) => [...items, { id, message, variant }]);
    window.setTimeout(() => {
      setToasts((items) => items.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3">
        {toasts.map((item) => (
          <div
            key={item.id}
            className={cn(
              "flex items-start gap-3 rounded-lg border bg-card p-4 text-sm text-card-foreground shadow-soft animate-fade-up",
              item.variant === "error" && "border-destructive/30"
            )}
          >
            {item.variant === "error" ? (
              <Info className="mt-0.5 h-4 w-4 text-destructive" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />
            )}
            <p className="flex-1">{item.message}</p>
            <button onClick={() => setToasts((items) => items.filter((toastItem) => toastItem.id !== item.id))}>
              <X className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
