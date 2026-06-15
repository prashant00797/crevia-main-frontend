import { authPageData } from "@/components/Auth/authConfigData";
import { AuthForm } from "@/components/Auth/AuthForm";
import { AuthShell } from "@/components/Auth/AuthShell";

function SignupPage() {
  const content = authPageData.signup;

  return (
    <AuthShell
      heroTitle={content.heroTitle}
      heroDescription={content.heroDescription}
    >
      <AuthForm mode="signup" />
    </AuthShell>
  );
}

export default SignupPage;
