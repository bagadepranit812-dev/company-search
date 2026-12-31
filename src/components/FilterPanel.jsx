import { Filter, RotateCcw } from "lucide-react";

function FilterPanel({
  states,
  statuses,
  selectedState,
  setSelectedState,
  selectedStatus,
  setSelectedStatus,
  resetFilters,
}) {

  return (
    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">

      <div className="flex items-center gap-2 text-sm text-slate-600">
        <Filter size={18} />
        Filters
      </div>

      <select
        value={selectedState}
        onChange={(e) => setSelectedState(e.target.value)}
        className="w-full sm:w-52 px-4 py-3 rounded-lg border border-slate-200 bg-white text-sm outline-none focus:ring-2 focus:ring-blue-500"
      >

        <option value="">All States</option>

        {states.map((state) => (
          <option key={state} value={state}>
            {state}
          </option>
        ))}

      </select>

      <select
        value={selectedStatus}
        onChange={(e) => setSelectedStatus(e.target.value)}
        className="w-full sm:w-52 px-4 py-3 rounded-lg border border-slate-200 bg-white text-sm outline-none focus:ring-2 focus:ring-blue-500"
      >

        <option value="">All Statuses</option>

        {statuses.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}

      </select>

      <button
        onClick={resetFilters}
        className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 px-2 py-2"
      >

        <RotateCcw size={16} />

        Reset Filters

      </button>

    </div>
  );
}

export default FilterPanel;