"use client";

import { useState } from "react";
import { SearchFilters, SavedQuery, defaultFilters } from "@/types/search";
import FilterPanel from "@/components/search/FilterPanel";
import SearchBar from "@/components/search/SearchBar";
import SavedQueries from "@/components/search/SavedQueries";
import { BookmarkPlus } from "lucide-react";

// Placeholder results type
interface EmailResult {
  id: string;
  date: string;
  from: string;
  to: string;
  subject: string;
  hasAttachments: boolean;
}

const MOCK_RESULTS: EmailResult[] = [
  { id: "1", date: "2013-03-15", from: "john.smith@example.com", to: "sarah.miller@legalcorp.com", subject: "Initial proposal for project timeline", hasAttachments: false },
  { id: "2", date: "2013-03-18", from: "sarah.miller@legalcorp.com", to: "john.smith@example.com", subject: "Re: Initial proposal — confirmed", hasAttachments: true },
  { id: "3", date: "2013-06-04", from: "michael.ross@example.com", to: "john.smith@example.com", subject: "Contract signed — please review attachments", hasAttachments: true },
  { id: "4", date: "2013-08-12", from: "john.smith@example.com", to: "sarah.miller@legalcorp.com", subject: "Delivery date dispute", hasAttachments: false },
  { id: "5", date: "2013-09-01", from: "sarah.miller@legalcorp.com", to: "michael.ross@example.com", subject: "Settlement offer — confidential", hasAttachments: true },
];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<SearchFilters>(defaultFilters);
  const [results, setResults] = useState<EmailResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [savedQueries, setSavedQueries] = useState<SavedQuery[]>([
    { id: "sq1", name: "Standard Project Audit", filters: { ...defaultFilters, keywords: ["contract", "project"] }, createdAt: "2024-01-01" },
    { id: "sq2", name: "Contract Dispute #402", filters: { ...defaultFilters, keywords: ["dispute", "settlement"], people: ["john.smith@example.com"] }, createdAt: "2024-01-10" },
  ]);
  const [activeQueryId, setActiveQueryId] = useState<string>();
  const [saveName, setSaveName] = useState("");
  const [showSaveForm, setShowSaveForm] = useState(false);

  function handleSearch() {
    setIsLoading(true);
    setHasSearched(true);
    // Simulate metadata-first search (real implementation connects to Gmail API)
    setTimeout(() => {
      let filtered = MOCK_RESULTS;
      if (query) {
        const q = query.toLowerCase();
        filtered = filtered.filter(
          (e) => e.subject.toLowerCase().includes(q) || e.from.toLowerCase().includes(q)
        );
      }
      if (filters.people.length > 0) {
        filtered = filtered.filter((e) =>
          filters.people.some(
            (p) => e.from.includes(p) || e.to.includes(p)
          )
        );
      }
      if (filters.keywords.length > 0) {
        filtered = filtered.filter((e) =>
          filters.keywords.some((k) => e.subject.toLowerCase().includes(k.toLowerCase()))
        );
      }
      if (filters.attachments === "with") filtered = filtered.filter((e) => e.hasAttachments);
      if (filters.attachments === "without") filtered = filtered.filter((e) => !e.hasAttachments);
      if (filters.exclusions.length > 0) {
        filtered = filtered.filter(
          (e) => !filters.exclusions.some((ex) => e.from.includes(ex) || e.to.includes(ex))
        );
      }
      setResults(filtered);
      setIsLoading(false);
    }, 600);
  }

  function saveQuery() {
    if (!saveName.trim()) return;
    const newQuery: SavedQuery = {
      id: `sq${Date.now()}`,
      name: saveName.trim(),
      filters,
      createdAt: new Date().toISOString(),
    };
    setSavedQueries((prev) => [...prev, newQuery]);
    setSaveName("");
    setShowSaveForm(false);
  }

  function loadQuery(q: SavedQuery) {
    setFilters(q.filters);
    setActiveQueryId(q.id);
  }

  function deleteQuery(id: string) {
    setSavedQueries((prev) => prev.filter((q) => q.id !== id));
    if (activeQueryId === id) setActiveQueryId(undefined);
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Discovery & Search</h1>
          <p className="mt-1 text-sm text-gray-400">
            Search through email correspondence. Filters applied in real-time on metadata — content analysis follows.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">

          {/* Left: Filters + Saved Queries */}
          <div className="flex flex-col gap-4">
            <FilterPanel filters={filters} onChange={setFilters} />

            {/* Save current query */}
            <div className="rounded-xl border border-gray-800 bg-gray-950 p-4">
              {showSaveForm ? (
                <div className="flex gap-2">
                  <input
                    autoFocus
                    value={saveName}
                    onChange={(e) => setSaveName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && saveQuery()}
                    placeholder="Query name…"
                    className="flex-1 rounded-md border border-gray-700 bg-gray-900 px-3 py-1.5 text-sm text-gray-100 outline-none focus:border-blue-500"
                  />
                  <button onClick={saveQuery} className="rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-500">Save</button>
                  <button onClick={() => setShowSaveForm(false)} className="text-xs text-gray-500 hover:text-gray-300">Cancel</button>
                </div>
              ) : (
                <button
                  onClick={() => setShowSaveForm(true)}
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-blue-400 transition-colors"
                >
                  <BookmarkPlus size={14} />
                  Save current query
                </button>
              )}
            </div>

            <SavedQueries
              queries={savedQueries}
              activeId={activeQueryId}
              onLoad={loadQuery}
              onDelete={deleteQuery}
            />
          </div>

          {/* Right: Search + Results */}
          <div className="flex flex-col gap-4">
            <SearchBar
              value={query}
              onChange={setQuery}
              onSearch={handleSearch}
              isLoading={isLoading}
              resultCount={hasSearched ? results.length : undefined}
            />

            {/* Results table */}
            {hasSearched && (
              <div className="rounded-xl border border-gray-800 bg-gray-950 overflow-hidden">
                {results.length === 0 ? (
                  <div className="p-8 text-center text-sm text-gray-500">
                    No emails match your filters.
                  </div>
                ) : (
                  <table className="w-full text-sm">
                    <thead className="border-b border-gray-800 bg-gray-900/60">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">Date</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">From</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">To</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">Subject</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">Att.</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800/60">
                      {results.map((email) => (
                        <tr key={email.id} className="hover:bg-gray-900/40 transition-colors cursor-pointer">
                          <td className="px-4 py-3 text-gray-400 whitespace-nowrap">{email.date}</td>
                          <td className="px-4 py-3 text-gray-300 truncate max-w-[160px]">{email.from}</td>
                          <td className="px-4 py-3 text-gray-300 truncate max-w-[160px]">{email.to}</td>
                          <td className="px-4 py-3 text-gray-100">{email.subject}</td>
                          <td className="px-4 py-3 text-center">
                            {email.hasAttachments && (
                              <span className="inline-block h-2 w-2 rounded-full bg-blue-400" title="Has attachments" />
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {!hasSearched && (
              <div className="rounded-xl border border-dashed border-gray-800 p-12 text-center">
                <p className="text-sm text-gray-500">Set your filters and click Search to find emails.</p>
                <p className="mt-1 text-xs text-gray-600">Searches metadata and headers first for performance on large datasets.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
