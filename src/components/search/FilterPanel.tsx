"use client";

import { SearchFilters, AttachmentFilter } from "@/types/search";
import TagInput from "./TagInput";
import { cn } from "@/lib/utils";

interface FilterPanelProps {
  filters: SearchFilters;
  onChange: (filters: SearchFilters) => void;
}

const attachmentOptions: { value: AttachmentFilter; label: string }[] = [
  { value: "any", label: "Any" },
  { value: "with", label: "With attachments" },
  { value: "without", label: "Without attachments" },
];

export default function FilterPanel({ filters, onChange }: FilterPanelProps) {
  function update<K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="flex flex-col gap-6 rounded-xl border border-gray-800 bg-gray-950 p-6">
      <h2 className="text-base font-semibold text-gray-100">Search Filters</h2>

      {/* People */}
      <TagInput
        label="People"
        placeholder="john@example.com or @domain.com"
        tags={filters.people}
        onChange={(v) => update("people", v)}
      />

      {/* Keywords */}
      <TagInput
        label="Keywords / Subject"
        placeholder="contract, dispute, settlement…"
        tags={filters.keywords}
        onChange={(v) => update("keywords", v)}
      />
      <p className="-mt-4 text-xs text-gray-500">Keywords are matched with OR logic</p>

      {/* Date range */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-300">Date Range</label>
        <div className="flex gap-3">
          <input
            type="date"
            value={filters.dateFrom}
            onChange={(e) => update("dateFrom", e.target.value)}
            className="flex-1 rounded-md border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-gray-100 outline-none focus:border-blue-500 transition-colors"
          />
          <span className="self-center text-gray-500">→</span>
          <input
            type="date"
            value={filters.dateTo}
            onChange={(e) => update("dateTo", e.target.value)}
            className="flex-1 rounded-md border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-gray-100 outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      {/* Attachments */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-300">Attachments</label>
        <div className="flex gap-2">
          {attachmentOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => update("attachments", opt.value)}
              className={cn(
                "rounded-md border px-3 py-1.5 text-sm transition-colors",
                filters.attachments === opt.value
                  ? "border-blue-500 bg-blue-900/40 text-blue-200"
                  : "border-gray-700 bg-gray-900 text-gray-400 hover:border-gray-500"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* CC / BCC */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-300">Include in search</label>
        <div className="flex gap-4">
          {(["includeCc", "includeBcc"] as const).map((key) => (
            <label key={key} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters[key]}
                onChange={(e) => update(key, e.target.checked)}
                className="accent-blue-500"
              />
              <span className="text-sm text-gray-400">{key === "includeCc" ? "CC" : "BCC"}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Exclusions */}
      <TagInput
        label="Exclusions"
        placeholder="noreply@example.com or @newsletter.com"
        tags={filters.exclusions}
        onChange={(v) => update("exclusions", v)}
      />
    </div>
  );
}
