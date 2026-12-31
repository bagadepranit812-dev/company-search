function HighlightText({ text, query }) {

  if (!query || !text) {
    return <>{text}</>;
  }

  const cleanQuery = query.trim();

  if (!cleanQuery || cleanQuery.length < 2) {
    return <>{text}</>;
  }

  const escapedQuery = cleanQuery.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );

  const regex = new RegExp(`(${escapedQuery})`, "gi");

  const parts = String(text).split(regex);

  return (

    <>
      {parts.map((part, index) =>

        part.toLowerCase() === cleanQuery.toLowerCase() ? (

          <mark
            key={index}
            className="bg-yellow-200 text-slate-900 rounded px-0.5"
          >
            {part}
          </mark>

        ) : (

          part

        )

      )}
    </>

  );

}

export default HighlightText;