"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [search, setSearch] = useState("");

  const router = useRouter();

  function handleSearch() {
    if (!search.trim()) {
      return;
    }

    router.push(
      `/events?search=${encodeURIComponent(search)}`
    );
  }

  return (
    <div className="flex gap-2">

      <input
        type="text"
        placeholder="Search events..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-40 rounded-lg border px-3 py-2"
      />

      <button
        onClick={handleSearch}
        className="rounded-lg bg-black px-3 py-2 text-white"
      >
        Search
      </button>

    </div>
  );
}