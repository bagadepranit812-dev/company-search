import { Search, X, Sparkles } from "lucide-react";

function SearchBar({ query, setQuery }) {

  const examples = [
    "Company name",
    "Previous company name",
    "Company registration number",
  ];

  return (

    <div className="w-full">

      <div className="relative">

        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          size={21}
        />

        <input
          type="search"
          value={query}
          maxLength={200}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search companies by name, previous name or registration number..."
          aria-label="Search companies"
          className="w-full pl-12 pr-12 py-4 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm text-sm sm:text-base"
        />

        {query && (

          <button
            onClick={() => setQuery("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-800"
            aria-label="Clear search"
          >

            <X size={20} />

          </button>

        )}

      </div>

      <div className="flex flex-wrap justify-between gap-2 mt-3">

        <div className="flex items-center gap-2 text-xs text-slate-500">

          <Sparkles size={14} className="text-blue-500" />

          Smart search supports approximate spelling.

        </div>

        <span className="text-xs text-slate-400">

          {query.length}/200

        </span>

      </div>

      <div className="flex flex-wrap gap-2 mt-3">

        {examples.map((example) => (

          <span
            key={example}
            className="text-xs px-3 py-1.5 bg-slate-100 text-slate-600 rounded-full"
          >

            {example}

          </span>

        ))}

      </div>

    </div>

  );

}

export default SearchBar;