"use client";

import { SavedQuery } from "@/types/search";
import { Bookmark, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface SavedQueriesProps {
  queries: SavedQuery[];
  activeId?: string;
  onLoad: (query: SavedQuery) => void;
  onDelete: (id: string) => void;
}

export default function SavedQueries({ queries, activeId, onLoad, onDelete }: SavedQueriesProps) {
  if (queries.length === 0) {
    return (
      <div className="rounded-xl border border-gray-800 bg-gray-950 p-6">
        <h3 className="text-sm font-semibold text-gray-300 mb-3">Saved Queries</h3>
        <p className="text-xs text-gray-500">No saved queries yet. Save your search to reuse it across cases.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-950 p-6">
      <h3 className="text-sm font-semibold text-gray-300 mb-3">Saved Queries</h3>
      <ul className="flex flex-col gap-2">
        {queries.map((q) => (
          <li
            key={q.id}
            className={cn(
              "flex items-center justify-between rounded-lg border px-3 py-2.5 transition-colors",
              activeId === q.id
                ? "border-blue-600 bg-blue-900/20"
                : "border-gray-800 bg-gray-900 hover:border-gray-600"
            )}
          >
            <button
              type="button"
              onClick={() => onLoad(q)}
              className="flex items-center gap-2 flex-1 text-left"
            >
              <Bookmark size={14} className="text-blue-400 shrink-0" />
              <div>
                <p className="text-sm text-gray-200">{q.name}</p>
                <p className="text-xs text-gray-500">
                  {q.filters.people.length} people · {q.filters.keywords.length} keywords
                </p>
              </div>
            </button>
            <button
              type="button"
              onClick={() => onDelete(q.id)}
              className="ml-2 text-gray-600 hover:text-red-400 transition-colors"
            >
              <Trash2 size={14} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
