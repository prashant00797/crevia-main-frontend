type AuthMode = "login" | "signup";

type AuthFieldConfig = {
  id: string;
  label: string;
  placeholder: string;
  type: "email" | "password" | "text";
};

type AuthPageConfig = {
  heroTitle: string;
  heroDescription: string;
  formTitle: string;
  fields: AuthFieldConfig[];
  submitLabel: string;
  alternatePrompt: string;
  alternateAction: string;
};

const authPageData: Record<AuthMode, AuthPageConfig> = {
  login: {
    heroTitle: "Welcome back, Creator.",
    heroDescription: "Your content pipeline is waiting.",
    formTitle: "Sign in to your account",
    fields: [
      {
        id: "login-identity",
        label: "Username or email",
        placeholder: "you@email.com or @username",
        type: "text",
      },
      {
        id: "login-password",
        label: "Password",
        placeholder: "••••••••",
        type: "password",
      },
    ],
    submitLabel: "Login",
    alternatePrompt: "Don't have an account?",
    alternateAction: "Sign up",
  },
  signup: {
    heroTitle: "Start creating smarter.",
    heroDescription: "Set up your account in seconds.",
    formTitle: "Create your account",
    fields: [
      {
        id: "signup-name",
        label: "Name",
        placeholder: "Your name",
        type: "text",
      },
      {
        id: "signup-username",
        label: "Username",
        placeholder: "Your username",
        type: "text",
      },
      {
        id: "signup-email",
        label: "Email address",
        placeholder: "you@email.com",
        type: "email",
      },
      {
        id: "signup-password",
        label: "Password",
        placeholder: "••••••••",
        type: "password",
      },
    ],
    submitLabel: "Create Account",
    alternatePrompt: "Already have an account?",
    alternateAction: "Login",
  },
};

export { authPageData };
export type { AuthFieldConfig, AuthMode };
