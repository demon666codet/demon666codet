import { cn } from "@/lib/utils"

type Variant = "success" | "building" | "error" | "paused"

const styles: Record<Variant, string> = {
  success: "bg-primary/15 text-primary",
  building: "bg-chart-3/15 text-chart-3",
  error: "bg-destructive/15 text-destructive",
  paused: "bg-muted text-muted-foreground",
}

export function StatusBadge({
  variant,
  children,
}: {
  variant: Variant
  children: React.ReactNode
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        styles[variant],
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full bg-current",
          variant === "building" && "animate-pulse",
        )}
      />
      {children}
    </span>
  )
}
