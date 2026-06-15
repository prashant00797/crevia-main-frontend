import { Play } from "lucide-react";

function AuthLogo() {
  return (
    <div className="relative inline-flex items-center gap-2.5 text-primary-foreground">
      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm bg-primary-foreground text-primary">
        <Play className="size-4 fill-current" />
      </span>
      <span className="font-display text-lg font-bold">
        Crevia
      </span>
    </div>
  );
}

export { AuthLogo };
