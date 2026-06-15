import { RouterProvider } from "react-router";
import appRoutes from "@/router/router.config";

const App = () => {
  return <RouterProvider router={appRoutes} />;
};

export default App;
