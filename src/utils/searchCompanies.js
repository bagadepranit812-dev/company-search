import Fuse from "fuse.js";

export const createCompanySearch = (companies) => {

  return new Fuse(companies, {

    keys: [
      {
        name: "name",
        weight: 0.55,
      },
      {
        name: "old_name",
        weight: 0.30,
      },
      {
        name: "company_number",
        weight: 0.15,
      },
    ],

    threshold: 0.38,
    ignoreLocation: true,
    minMatchCharLength: 2,
    includeScore: true,
    shouldSort: true,

  });

};


export const searchCompanies = (companies, fuse, query) => {

  const value = query.trim().toLowerCase();

  if (!value) {
    return companies;
  }

  // Exact company registration number
  const exactNumber = companies.filter(
    (company) =>
      company.company_number.toLowerCase() === value
  );

  // Exact current company name
  const exactName = companies.filter(
    (company) =>
      company.name.toLowerCase() === value
  );

  // Exact previous company name
  const exactOldName = companies.filter(
    (company) =>
      company.old_name?.toLowerCase() === value
  );

  // Partial matches
  const partialMatches = companies.filter((company) => {

    return [
      company.name,
      company.old_name,
      company.company_number,
    ].some((field) =>
      String(field || "").toLowerCase().includes(value)
    );

  });

  // Approximate matches
  const fuzzyMatches = fuse.search(value);

  // Maintain relevance priority and remove duplicate records
  const results = new Map();

  [
    ...exactNumber,
    ...exactName,
    ...exactOldName,
    ...partialMatches,
    ...fuzzyMatches.map((result) => result.item),

  ].forEach((company) => {

    results.set(company.company_number, company);

  });

  return Array.from(results.values());

};