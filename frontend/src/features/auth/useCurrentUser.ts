import { getMe } from "@/services/authService";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

function useCurrentUser() {
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: getMe,
    retry: (failureCount, error) => {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        return false;
      }

      return failureCount < 2;
    },
  });
}

export { useCurrentUser };
