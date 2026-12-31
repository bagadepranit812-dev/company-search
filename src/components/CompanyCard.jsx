import HighlightText from "./HighlightText";

import {
  Building2,
  MapPin,
  CalendarDays,
  IndianRupee,
  Hash,
} from "lucide-react";

function CompanyCard({ company, query }) {

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date + "T00:00:00").toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  const formatCapital = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(amount) || 0);
  };

  const statusColors = {
    Active: "bg-green-100 text-green-700",
    Amalgamated: "bg-blue-100 text-blue-700",
    "Strike Off": "bg-red-100 text-red-700",
    "Under Liquidation": "bg-amber-100 text-amber-700",
  };

  return (

    <article className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow">

      <div className="flex flex-col sm:flex-row justify-between gap-3">

        <div className="flex gap-3">

          <div className="h-11 w-11 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">

            <Building2 size={22} />

          </div>

          <div>

            <h3 className="font-semibold text-slate-900 text-base">

              <HighlightText
                text={company.name}
                query={query}
              />

            </h3>

            <p className="text-xs text-slate-500 mt-1 break-all">

              <Hash size={12} className="inline mr-1" />

              {company.company_number}

            </p>

          </div>

        </div>

        <span
          className={`h-fit w-fit text-xs font-semibold px-3 py-1.5 rounded-full ${
            statusColors[company.status] ||
            "bg-slate-100 text-slate-700"
          }`}
        >

          {company.status}

        </span>

      </div>

      {company.old_name && (

        <p className="mt-4 text-sm text-slate-600">

          <span className="font-medium">
            Previously known as:
          </span>{" "}

          <HighlightText
            text={company.old_name}
            query={query}
          />


        </p>

      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5 pt-4 border-t border-slate-100">

        <div className="flex items-center gap-2 text-sm text-slate-600">

          <MapPin size={16} className="text-slate-400" />

          {company.state}

        </div>

        <div className="flex items-center gap-2 text-sm text-slate-600">

          <CalendarDays size={16} className="text-slate-400" />

          {formatDate(company.incorporated)}

        </div>

        <div className="flex items-center gap-2 text-sm text-slate-600">

          <IndianRupee size={16} className="text-slate-400" />

          {formatCapital(company.paid_up_capital_inr)}

        </div>

      </div>

    </article>

  );
}

export default CompanyCard;