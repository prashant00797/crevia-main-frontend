import { authPageData } from "@/components/Auth/authConfigData";
import { AuthForm } from "@/components/Auth/AuthForm";
import { AuthShell } from "@/components/Auth/AuthShell";

function LoginPage() {
  const content = authPageData.login;

  return (
    <AuthShell
      heroTitle={content.heroTitle}
      heroDescription={content.heroDescription}
    >
      <AuthForm mode="login" />
    </AuthShell>
  );
}

export default LoginPage;
