import { cn } from "@/lib/utils";

function CreviaLogo({ className, markClassName}: { className?: string; markClassName?: string}) {
  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "inline-flex size-8 shrink-0 overflow-hidden rounded-sm",
          markClassName,
        )}
      >
        <img
          src="/favicon.ico"
          alt="crevia"
          aria-hidden="true"
          width={40}
          height={40}
          className="size-full object-cover"
        />
      </span>

      <span className="font-display text-lg font-bold tracking-tight text-foreground">
        Crevia
      </span>
    </div>
  );
}

export { CreviaLogo };