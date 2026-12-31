import { useEffect, useMemo, useState } from "react";
import Papa from "papaparse";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import FilterPanel from "./components/FilterPanel";
import CompanyCard from "./components/CompanyCard";
import EmptyState from "./components/EmptyState";

import { createCompanySearch, searchCompanies } from "./utils/searchCompanies";

import { LoaderCircle, AlertCircle } from "lucide-react";

function App() {
  const [companies, setCompanies] = useState([]);
  const [query, setQuery] = useState("");

  const [selectedState, setSelectedState] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  // Load CSV dataset
  useEffect(() => {
    Papa.parse("/companies.csv", {
      download: true,
      header: true,
      skipEmptyLines: true,

      complete: (results) => {
        const cleanedData = results.data
          .filter((company) => company.company_number && company.name)
          .map((company) => ({
            ...company,
            old_name: company.old_name || "",
            paid_up_capital_inr: Number(company.paid_up_capital_inr) || 0,
          }));

        setCompanies(cleanedData);
        setLoading(false);
      },

      error: () => {
        setError("Unable to load company data. Please check the CSV file.");

        setLoading(false);
      },
    });
  }, []);

  // Create search index
  const fuse = useMemo(() => {
    if (!companies.length) return null;

    return createCompanySearch(companies);
  }, [companies]);

  // Apply search and filters
  const filteredCompanies = useMemo(() => {
    if (!fuse) return [];

    let results = searchCompanies(companies, fuse, query.slice(0, 200));

    if (selectedState) {
      results = results.filter((company) => company.state === selectedState);
    }

    if (selectedStatus) {
      results = results.filter((company) => company.status === selectedStatus);
    }

    return results;
  }, [companies, fuse, query, selectedState, selectedStatus]);

  // Dynamic filters
  const states = useMemo(() => {
    return [...new Set(companies.map((company) => company.state))]
      .filter(Boolean)
      .sort();
  }, [companies]);

  const statuses = useMemo(() => {
    return [...new Set(companies.map((company) => company.status))]
      .filter(Boolean)
      .sort();
  }, [companies]);

  // Pagination
  const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);

  const paginatedCompanies = filteredCompanies.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  // Reset page when search or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [query, selectedState, selectedStatus]);

  const resetFilters = () => {
    setQuery("");
    setSelectedState("");
    setSelectedStatus("");
    setCurrentPage(1);
  };

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <LoaderCircle size={35} className="animate-spin text-blue-600" />

        <p className="mt-4 text-slate-600">Loading company database...</p>
      </div>
    );
  }

  // Error screen
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-5">
        <div className="bg-white rounded-xl p-8 text-center border border-red-200">
          <AlertCircle size={35} className="text-red-500 mx-auto" />

          <h2 className="font-semibold mt-3">Something went wrong</h2>

          <p className="text-sm text-slate-500 mt-2">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header totalCompanies={companies.length} />

      <main className="max-w-7xl mx-auto px-5 py-10">
        {/* Heading */}

        <section className="mb-8">
          <p className="text-blue-600 font-semibold text-sm mb-2">
            COMPANY DIRECTORY
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
            Find the right company.
          </h1>

          <p className="text-slate-500 mt-3 max-w-2xl">
            Search through 600 companies using registered names, previous names
            or company registration numbers. Even approximate spellings work.
          </p>
        </section>

        {/* Search */}

        <section className="bg-white p-5 sm:p-7 rounded-2xl border border-slate-200 shadow-sm">
          <SearchBar query={query} setQuery={setQuery} />

          <div className="mt-6">
            <FilterPanel
              states={states}
              statuses={statuses}
              selectedState={selectedState}
              setSelectedState={setSelectedState}
              selectedStatus={selectedStatus}
              setSelectedStatus={setSelectedStatus}
              resetFilters={resetFilters}
            />

            {/* Active Filter Indicators */}

            {(selectedState || selectedStatus) && (
              <div className="flex flex-wrap gap-2 mt-4">
                {selectedState && (
                  <span className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-xs">
                    State: {selectedState}
                  </span>
                )}

                {selectedStatus && (
                  <span className="bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-xs">
                    Status: {selectedStatus}
                  </span>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Results heading */}

        <section className="mt-9">
          <div className="flex justify-between items-center mb-5">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Company Results
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Found {filteredCompanies.length} matching companies out of{" "}
                {companies.length} total companies.
              </p>
            </div>
          </div>

          {/* Company results */}

          {paginatedCompanies.length > 0 ? (
            <div className="space-y-4">
              {paginatedCompanies.map((company) => (
                <CompanyCard
                  key={company.company_number}
                  company={company}
                  query={query}
                />
              ))}
            </div>
          ) : (
            <EmptyState query={query} reset={resetFilters} />
          )}

          {/* Pagination */}

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-5 mt-8">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((page) => page - 1)}
                className="px-4 py-2 rounded-lg border bg-white text-sm disabled:opacity-40"
              >
                Previous
              </button>

              <span className="text-sm text-slate-600">
                Page {currentPage} of {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((page) => page + 1)}
                className="px-4 py-2 rounded-lg border bg-white text-sm disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-16">
        <div className="max-w-7xl mx-auto px-5 py-6 text-center text-sm text-slate-500">
          CompanyScope © 2026 | Intelligent Company Search
        </div>
      </footer>
    </div>
  );
}

export default App;
