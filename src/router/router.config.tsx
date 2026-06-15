import LoginPage from "@/pages/LoginPage";
import ProtectedRoute from "@/router/ProtectedRoute";
import SignupPage from "@/pages/SignupPage";
import { createBrowserRouter } from "react-router";
import PublicRoute from "@/router/PublicRoute";

const appRoutes = createBrowserRouter([
  // public routes
  {
    path: "/login",
    element: (
      <PublicRoute>
        <LoginPage />
      </PublicRoute>
    ),
  },
  {
    path: "/signup",
    element: (
      <PublicRoute>
        <SignupPage />
      </PublicRoute>
    ),
  },
  //protected routes
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <div>Dashboard</div>
      </ProtectedRoute>
    ),
  },
]);

export default appRoutes;
