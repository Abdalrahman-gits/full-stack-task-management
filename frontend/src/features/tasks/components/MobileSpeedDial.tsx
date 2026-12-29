import { Button } from "@/ui/button";
import { LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { DASHBOARD_LINKS } from "../constants";
import { useLogout } from "@/features/auth/useLogout";
import SpeedDialElement from "./SpeedDialElement";

function MobileSpeedDial() {
  const [isOpen, setIsOpen] = useState(false);
  const { mutate: logout } = useLogout();

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <div className="fixed right-5 bottom-5 z-50 sm:hidden">
      {/* Speed Dial Items */}
      <ul
        aria-hidden={!isOpen}
        className={`absolute right-0 bottom-[calc(100%+1rem)] flex flex-col items-end gap-3 transition-all duration-200 ease-out ${
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible translate-y-3 opacity-0"
        } `}
      >
        {DASHBOARD_LINKS.map(({ path, label, icon }) => (
          <SpeedDialElement
            key={path}
            path={path}
            label={label}
            icon={icon}
            onClick={closeMenu}
          />
        ))}

        <SpeedDialElement
          label="logout"
          icon={LogOut}
          onClick={() => {
            closeMenu();
            logout();
          }}
        />
      </ul>

      {/* Main Toggle Button */}
      <Button
        size="icon-lg"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        className="size-14 rounded-full shadow-lg"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
      </Button>
    </div>
  );
}

export default MobileSpeedDial;
