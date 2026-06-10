import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";
import { SearchIcon2 } from "./Icons";

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "outline" | "danger" | "soft";
  size?: "sm" | "md" | "lg";
}) {
  const variants = {
    primary: "bg-gradient-to-r from-teal-500 to-emerald-500 text-white hover:from-teal-600 hover:to-emerald-600 shadow-lg shadow-teal-500/20",
    soft: "bg-teal-500/10 text-teal-400 hover:bg-teal-500/20",
    ghost: "text-[#8b949e] hover:bg-[#161b22] hover:text-[#e6edf3]",
    outline: "border border-[#21262d] text-[#e6edf3] hover:bg-[#161b22]",
    danger: "bg-rose-500/90 text-white hover:bg-rose-600",
  };
  const sizes = { sm: "px-3 py-1.5 text-xs", md: "px-4 py-2.5 text-sm", lg: "px-6 py-3 text-sm" };
  return (
    <button className={cn("inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none", variants[variant], sizes[size], className)} {...props} />
  );
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input className={cn("w-full rounded-xl px-4 py-2.5 text-sm text-[#e6edf3] outline-none transition placeholder:text-[#484f58] focus:ring-2 focus:ring-teal-500/40", className)} style={{ background: "#161b22", border: "1px solid #21262d" }} {...props} />
  );
}

export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea className={cn("w-full rounded-xl px-4 py-2.5 text-sm text-[#e6edf3] outline-none transition placeholder:text-[#484f58] focus:ring-2 focus:ring-teal-500/40", className)} style={{ background: "#161b22", border: "1px solid #21262d" }} {...props} />
  );
}

export function Select({ className, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn("w-full rounded-xl px-4 py-2.5 text-sm text-[#e6edf3] outline-none transition", className)} style={{ background: "#161b22", border: "1px solid #21262d" }} {...props}>{children}</select>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("rounded-2xl", className)} style={{ background: "#161b22", border: "1px solid #21262d" }}>{children}</div>
  );
}

export function Badge({ children, color = "indigo", className }: { children: ReactNode; color?: "indigo" | "green" | "amber" | "rose" | "slate" | "teal"; className?: string }) {
  const colors = {
    indigo: "bg-indigo-500/15 text-indigo-300",
    green: "bg-emerald-500/15 text-emerald-400",
    amber: "bg-amber-500/15 text-amber-400",
    rose: "bg-rose-500/15 text-rose-400",
    slate: "bg-[#21262d] text-[#8b949e]",
    teal: "bg-teal-500/15 text-teal-400",
  };
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold", colors[color], className)}>{children}</span>
  );
}

export function Spinner({ className }: { className?: string }) {
  return <div className={cn("h-6 w-6 animate-spin rounded-full border-2 border-[#21262d] border-t-teal-500", className)} />;
}

export function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center text-amber-400" style={{ fontSize: size }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= Math.round(value) ? "" : "text-[#484f58]"}>&#9733;</span>
      ))}
    </span>
  );
}

export function EmptyState({ icon, title, desc, action }: { icon?: ReactNode; title: string; desc?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl px-6 py-16 text-center" style={{ background: "#161b22", border: "1px dashed #21262d" }}>
      {icon && <div className="mb-3">{typeof icon === "string" ? <SearchIcon2 className="h-10 w-10 text-[#484f58]" /> : icon}</div>}
      <h3 className="text-lg font-semibold text-[#e6edf3]">{title}</h3>
      {desc && <p className="mt-1 max-w-sm text-sm text-[#8b949e]">{desc}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
