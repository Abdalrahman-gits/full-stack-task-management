import type React from "react";
import { useState } from "react";
import { useSearchParams } from "react-router";

function SearchInput() {
  const [searchParams, setSearchParams] = useSearchParams("");
  const [query, setQuery] = useState(() => searchParams.get("query") ?? "");

  function handleTaskSearch(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;

    setQuery(() => value);
    setSearchParams((prev) => {
      if (!value.trim()) prev.delete("query");
      else prev.set("query", value);

      return prev;
    });
  }

  return (
    <input
      type="text"
      name="task-search"
      value={query}
      className="bg-input text-ink rounded-7 h-11 w-72.5 max-w-full min-w-0 px-5 font-medium"
      placeholder="Search anything..."
      onChange={handleTaskSearch}
    />
  );
}

export default SearchInput;
