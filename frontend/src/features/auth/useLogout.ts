import { logout } from "@/services/authService";
import { useMutation } from "@tanstack/react-query";

function useLogout() {
  return useMutation({
    mutationFn: logout,
    onSettled: () => {
      window.dispatchEvent(new Event("auth:session-expired"));
    },
  });
}

export { useLogout };
