import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import SignupPage from "./features/auth/pages/SignupPage";
import AuthLayout from "./features/auth/components/AuthLayout";
import LoginPage from "./features/auth/pages/LoginPage";
import DashboardLayout from "./features/tasks/components/DashboardLayout";
import TasksPage from "./features/tasks/pages/TasksPage";
import { Toaster } from "./ui/sonner";
import ProtectedRoute from "./ui/ProtectedRoute";
import GuestRoute from "./ui/GuestRoute";

const router = createBrowserRouter([
  {
    element: <GuestRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: "/", element: <Navigate to="/login" replace /> },
          { path: "/login", element: <LoginPage /> },
          { path: "/signup", index: true, element: <SignupPage /> },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            path: "/dashboard",
            element: <Navigate to="/dashboard/tasks" replace />,
          },
          { path: "/dashboard/tasks", element: <TasksPage /> },
          // { path: "/dashboard/profile", element: <ProfilePage /> },
        ],
      },
    ],
  },
]);

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Toaster position="top-right" />
    </QueryClientProvider>
  );
}

export default App;
