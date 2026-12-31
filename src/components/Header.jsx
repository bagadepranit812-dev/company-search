import { Building2, Database } from "lucide-react";

function Header({ totalCompanies }) {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-5 py-5 flex justify-between items-center">

        <div className="flex items-center gap-3">

          <div className="bg-blue-600 text-white p-2.5 rounded-xl">
            <Building2 size={25} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-slate-900">
              CompanyScope
            </h1>

            <p className="text-xs text-slate-500">
              Intelligent Company Search
            </p>
          </div>

        </div>

        <div className="hidden sm:flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-4 py-2 rounded-lg">

          <Database size={17} />

          <span>
            {totalCompanies} Companies
          </span>

        </div>

      </div>
    </header>
  );
}

export default Header;