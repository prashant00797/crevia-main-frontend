import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-11 w-full min-w-0 rounded-md border-[1.5px] border-line bg-card px-3.5 py-2.5 text-sm text-ink-900 transition-[color,box-shadow] outline-none",
        "placeholder:text-ink-400 selection:bg-brand-200",
        "focus-visible:border-brand-500 focus-visible:ring-4 focus-visible:ring-brand-100",
        "aria-invalid:border-destructive aria-invalid:ring-4 aria-invalid:ring-destructive/15",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
