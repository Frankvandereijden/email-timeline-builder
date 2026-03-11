import Link from "next/link";
import { Search, Clock, MessageSquare, LayoutDashboard } from "lucide-react";

const features = [
  { href: "/search", icon: Search, label: "Discovery & Search", description: "Find relevant emails using advanced filters" },
  { href: "/timeline", icon: Clock, label: "Timeline Generation", description: "Auto-generate chronological event timelines", soon: true },
  { href: "/chat", icon: MessageSquare, label: "AI Q&A Assistant", description: "Ask questions about your email dataset", soon: true },
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard", description: "Overview of all cases and timelines", soon: true },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-8">
      <div className="max-w-2xl w-full">
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight">Email Timeline Builder</h1>
          <p className="mt-2 text-gray-400">Transform email correspondence into legal-grade chronological timelines.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map(({ href, icon: Icon, label, description, soon }) => (
            <Link
              key={href}
              href={soon ? "#" : href}
              className={`group rounded-xl border p-5 transition-colors ${
                soon
                  ? "border-gray-800 bg-gray-900/30 cursor-not-allowed opacity-50"
                  : "border-gray-800 bg-gray-900 hover:border-blue-600 hover:bg-blue-950/20"
              }`}
            >
              <div className="flex items-start gap-3">
                <Icon size={20} className="mt-0.5 text-blue-400 shrink-0" />
                <div>
                  <p className="font-medium text-gray-100">
                    {label}
                    {soon && <span className="ml-2 text-xs text-gray-500">coming soon</span>}
                  </p>
                  <p className="mt-0.5 text-sm text-gray-500">{description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
