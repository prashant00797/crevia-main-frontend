import type { ReactNode } from "react";

import { AuthLogo } from "@/components/Auth/AuthLogo";

type AuthShellProps = {
  heroTitle: string;
  heroDescription: string;
  children: ReactNode;
};

function AuthShell({ heroTitle, heroDescription, children }: AuthShellProps) {
  return (
    <main className="grid min-h-screen bg-card lg:grid-cols-2">
      <section className="relative flex min-h-72 flex-col overflow-hidden bg-primary px-7 pt-18 pb-10 text-primary-foreground lg:min-h-screen lg:px-18 lg:pt-12 lg:pb-16">
        <span className="absolute -top-16 -right-12 size-52 rounded-full bg-primary-foreground/[0.07] lg:-top-20 lg:-right-20 lg:size-80" />
        <span className="absolute -bottom-32 -left-16 hidden size-70 rounded-full bg-primary-foreground/5 lg:block" />

        <AuthLogo />

        <div className="relative mt-7 lg:my-auto">
          <h2 className="font-display text-3xl leading-tight font-bold lg:text-4xl">
            {heroTitle}
          </h2>
          <p className="mt-2.5 text-base text-primary-foreground/80 lg:mt-4 lg:text-lg">
            {heroDescription}
          </p>
        </div>
      </section>

      <section className="flex flex-1 items-start justify-center bg-card px-7 py-9 lg:items-center lg:px-16 lg:py-16">
        {children}
      </section>
    </main>
  );
}

export { AuthShell };
