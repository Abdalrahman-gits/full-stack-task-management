import { useCurrentUser } from "@/features/auth/useCurrentUser";
import { Navigate, Outlet } from "react-router";

function GuestRoute() {
  const { isLoading, data } = useCurrentUser();

  if (isLoading) return null;

  if (data) return <Navigate to={"/dashboard"} replace />;

  return <Outlet />;
}

export default GuestRoute;
