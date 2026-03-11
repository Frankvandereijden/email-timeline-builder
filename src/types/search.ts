export type AttachmentFilter = "any" | "with" | "without";

export interface SearchFilters {
  people: string[];           // email addresses or @domains
  keywords: string[];         // OR logic
  dateFrom: string;
  dateTo: string;
  attachments: AttachmentFilter;
  includeCc: boolean;
  includeBcc: boolean;
  exclusions: string[];       // addresses, domains, mailing lists
}

export interface SavedQuery {
  id: string;
  name: string;
  filters: SearchFilters;
  createdAt: string;
}

export const defaultFilters: SearchFilters = {
  people: [],
  keywords: [],
  dateFrom: "",
  dateTo: "",
  attachments: "any",
  includeCc: false,
  includeBcc: false,
  exclusions: [],
};
