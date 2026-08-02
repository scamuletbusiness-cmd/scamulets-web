"use client";

import { useMemo, useState, type FormEvent } from "react";
import { searchTypes } from "@/lib/content";

type VerificationSearchFormProps = {
  onSearch: (query: string, type: string) => void;
  initialQuery?: string;
  initialType?: string;
};

export function VerificationSearchForm({
  onSearch,
  initialQuery = "",
  initialType = "certificate",
}: VerificationSearchFormProps) {
  const [query, setQuery] = useState(initialQuery);
  const [searchType, setSearchType] = useState(initialType);

  const placeholder = useMemo(() => {
    const selected = searchTypes.find((item) => item.value === searchType);
    return selected ? `กรอก${selected.label}` : "กรอกข้อมูล";
  }, [searchType]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(query.trim(), searchType);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col gap-3 rounded-[1.5rem] border border-[#c9a227]/30 bg-black/50 p-3 shadow-[0_0_30px_rgba(201,162,39,0.14)] md:flex-row"
    >
      <select
        value={searchType}
        onChange={(event) => setSearchType(event.target.value)}
        className="rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-sm text-[#f7f0de] outline-none"
      >
        {searchTypes.map((type) => (
          <option key={type.value} value={type.value} className="bg-[#111111] text-[#f7f0de]">
            {type.label}
          </option>
        ))}
      </select>
      <input
        aria-label="หมายเลขรับรอง"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-sm text-[#f7f0de] outline-none ring-0 placeholder:text-[#8b825d]"
      />
      <button
        type="submit"
        className="rounded-full bg-[#d4af37] px-5 py-3 text-sm font-semibold text-[#170f04] transition hover:bg-[#f1c96a]"
      >
        ค้นหา
      </button>
    </form>
  );
}
