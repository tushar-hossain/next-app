"use client";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function MealsSearchInput() {
  const [search, setSearch] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const searchQuery = { search };
    const urlQuery = new URLSearchParams(searchQuery);
    const url = `${pathname}?${urlQuery}`;
    router.push(url);
  }, [search]);

  return (
    <div className="text-center">
      <input
        className="input border px-3 mb-6"
        placeholder="Search meals"
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}
