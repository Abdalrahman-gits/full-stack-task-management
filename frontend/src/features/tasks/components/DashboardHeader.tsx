import ThemeToggler from "@/ui/ThemeToggler";
import SearchInput from "./SearchInput";

function DashboardHeader() {
  return (
    <header className="bg-card flex h-19 items-center justify-between gap-3">
      <div className="shrink-0" />
      <SearchInput />
      <div className="pr-5">
        <ThemeToggler />
      </div>
    </header>
  );
}

export default DashboardHeader;
