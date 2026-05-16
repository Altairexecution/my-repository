import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Dialog({ open, title, description, children, onClose, footer }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-slate-950/40 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg animate-fade-up rounded-lg border bg-card text-card-foreground shadow-soft">
        <div className="flex items-start justify-between gap-4 border-b p-5">
          <div>
            <h2 className="text-lg font-semibold">{title}</h2>
            {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
          </div>
          <button className="rounded-md p-1 hover:bg-muted" onClick={onClose} aria-label="Close dialog">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-5">{children}</div>
        <div className="flex justify-end gap-3 border-t p-4">{footer || <Button onClick={onClose}>Done</Button>}</div>
      </div>
    </div>
  );
}
