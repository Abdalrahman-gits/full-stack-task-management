import { Loader2, LogOut } from "lucide-react";
import { useLogout } from "../useLogout";

function Logout() {
  const { mutate: logout, isPending } = useLogout();

  return (
    <button
      className="rounded-14 bg-destructive/10 hover:bg-destructive/20 mt-auto mb-3 flex size-11.5 cursor-pointer items-center justify-center text-red-600 transition-colors"
      onClick={() => logout()}
    >
      {isPending ? (
        <Loader2 className="size-4.5 animate-spin" />
      ) : (
        <LogOut className="size-5" />
      )}
    </button>
  );
}

export default Logout;
