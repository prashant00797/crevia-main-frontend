import { authPageData, type AuthMode } from "@/components/Auth/authConfigData";
import { AuthField } from "@/components/Auth/AuthField";
import { Button } from "@/components/ui/button";

function AuthForm({ mode }: { mode: AuthMode }) {
  const content = authPageData[mode];

  return (
    <div className="w-full max-w-119">
      <h1 className="font-display text-2xl leading-tight font-bold text-foreground lg:text-3xl">
        {content.formTitle}
      </h1>

      <form className="mt-6 lg:mt-9" onSubmit={(e) => e.preventDefault()}>
        <div className="grid gap-4 lg:gap-5">
          {content.fields.map((field) => (
            <AuthField key={field.id} field={field} />
          ))}
        </div>

        <Button
          type="submit"
          className="mt-5 h-14 w-full rounded-md bg-primary text-base font-semibold text-primary-foreground shadow-brand hover:bg-brand-700 lg:mt-6 lg:text-lg"
        >
          {content.submitLabel}
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-muted-foreground lg:mt-6 lg:text-base">
        {content.alternatePrompt}
        <button
          type="button"
          className="font-semibold text-primary hover:text-brand-700"
        >
          {content.alternateAction}
        </button>
      </p>
    </div>
  );
}

export { AuthForm };
