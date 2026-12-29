import { useCurrentUser } from "@/features/auth/useCurrentUser";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { Navigate, Outlet, useNavigate } from "react-router";

function ProtectedRoute() {
  const { isLoading, data } = useCurrentUser();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  useEffect(() => {
    function handleSessionExp() {
      queryClient.setQueryData(["currentUser"], null);
      queryClient.removeQueries({
        predicate: (query) => query.queryKey[0] !== "currentUser",
      });
      navigate("/login", { replace: true });
    }

    addEventListener("auth:session-expired", handleSessionExp);

    return () => removeEventListener("auth:session-expired", handleSessionExp);
  }, [navigate, queryClient]);

  if (isLoading) return null;
  if (!data) return <Navigate to={"/login"} replace />;

  return <Outlet />;
}

export default ProtectedRoute;
