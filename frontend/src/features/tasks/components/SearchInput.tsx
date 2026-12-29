import type React from "react";
import { useSearchParams } from "react-router";

function SearchInput() {
  const [, setSearchParams] = useSearchParams("");

  function handleTaskSearch(e: React.ChangeEvent<HTMLInputElement>) {
    const query = e.target.value;

    setSearchParams((prev) => {
      if (!query.trim()) prev.delete("query");
      else prev.set("query", query);

      return prev;
    });
  }

  return (
    <input
      type="text"
      name="task-search"
      className="bg-input text-ink rounded-7 h-11 w-72.5 max-w-full min-w-0 px-5 font-medium"
      placeholder="Search anything..."
      onChange={handleTaskSearch}
    />
  );
}

export default SearchInput;
