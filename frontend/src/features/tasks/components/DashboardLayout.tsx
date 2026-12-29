import Sidebar from "./Sidebar";
import { Outlet } from "react-router";
import DashboardHeader from "./DashboardHeader";
import MobileSpeedDial from "./MobileSpeedDial";

function DashboardLayout() {
  return (
    <div className="text-ink grid h-dvh grid-rows-[auto_1fr] overflow-hidden sm:grid-cols-[auto_1fr]">
      <Sidebar />
      <DashboardHeader />
      <main className="bg-canvas min-h-0 overflow-auto px-7.5 py-10">
        <Outlet />
      </main>
      <MobileSpeedDial />
    </div>
  );
}

export default DashboardLayout;
