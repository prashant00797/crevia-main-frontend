import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import type { AuthFieldConfig } from "@/components/Auth/authConfigData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function AuthField({ field }: { field: AuthFieldConfig }) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = field.type === "password";

  return (
    <div className="grid gap-2">
      <Label
        htmlFor={field.id}
        className="text-sm font-semibold text-ink-700 lg:text-base"
      >
        {field.label}
      </Label>
      <div className="relative">
        <Input
          id={field.id}
          name={field.id}
          type={isPassword && showPassword ? "text" : field.type}
          placeholder={field.placeholder}
          autoComplete="off"
          className="h-12 rounded-md px-4 text-base lg:h-13"
        />
        {isPassword && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((visible) => !visible)}
            className="absolute top-2.5 right-2 size-9  rounded-sm text-ink-400 hover:bg-transparent hover:text-ink-700"
          >
            {showPassword ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </Button>
        )}
      </div>
    </div>
  );
}

export { AuthField };
