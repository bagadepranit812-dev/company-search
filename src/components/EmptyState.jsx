import { SearchX } from "lucide-react";

function EmptyState({ query, reset }) {

  return (

    <div className="bg-white border border-slate-200 rounded-xl py-16 px-5 text-center">

      <div className="mx-auto h-14 w-14 rounded-full bg-slate-100 flex items-center justify-center">

        <SearchX size={27} className="text-slate-500" />

      </div>

      <h3 className="text-lg font-semibold text-slate-900 mt-5">

        No companies found

      </h3>

      <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">

        We couldn't find any matching companies.

        Try checking the spelling, using a shorter name,
        or changing your filters.

      </p>

      {query && (

        <p className="text-sm text-slate-500 mt-2">

          Search: <strong>{query.slice(0, 100)}</strong>

        </p>

      )}

      <button
        onClick={reset}
        className="mt-6 px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
      >

        Clear Search & Filters

      </button>

    </div>

  );
}

export default EmptyState;