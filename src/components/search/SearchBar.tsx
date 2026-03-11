"use client";

import { Search } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  isLoading?: boolean;
  resultCount?: number;
}

export default function SearchBar({ value, onChange, onSearch, isLoading, resultCount }: SearchBarProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
          />
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onSearch()}
            placeholder="Quick search across all email content…"
            className="w-full rounded-lg border border-gray-700 bg-gray-900 py-2.5 pl-9 pr-4 text-sm text-gray-100 placeholder-gray-500 outline-none focus:border-blue-500 transition-colors"
          />
        </div>
        <button
          type="button"
          onClick={onSearch}
          disabled={isLoading}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500 disabled:opacity-50 transition-colors"
        >
          {isLoading ? "Searching…" : "Search"}
        </button>
      </div>
      {resultCount !== undefined && (
        <p className="text-xs text-gray-500">
          {resultCount.toLocaleString()} email{resultCount !== 1 ? "s" : ""} found
        </p>
      )}
    </div>
  );
}
