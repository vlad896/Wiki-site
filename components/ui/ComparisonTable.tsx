import Badge from "./Badge";

type CellValue = "excellent" | "neutral" | "low";

interface ComparisonTableProps {
  headers: readonly string[];
  rows: readonly {
    feature: string;
    values: readonly CellValue[];
    labels: readonly string[];
  }[];
  highlightColumn?: number;
  className?: string;
}

export default function ComparisonTable({
  headers,
  rows,
  highlightColumn,
  className = "",
}: ComparisonTableProps) {
  return (
    <div className={`table-wrapper rounded-2xl border border-slate-200 ${className}`}>
      <table className="w-full min-w-[640px] text-left" role="table">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            {headers.map((header, i) => (
              <th
                key={i}
                scope={i === 0 ? "col" : undefined}
                className={`px-4 py-4 text-sm font-semibold text-slate-700 lg:px-6 ${
                  i === 0 ? "w-[180px]" : ""
                } ${
                  highlightColumn !== undefined && i === highlightColumn
                    ? "bg-primary-50 text-primary-700"
                    : ""
                }`}
              >
                {header}
                {highlightColumn !== undefined && i === highlightColumn && (
                  <span className="ml-2 inline-block rounded-full bg-primary-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                    Best
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row, rowIdx) => (
            <tr
              key={rowIdx}
              className="transition-colors hover:bg-slate-50/50"
            >
              <td className="px-4 py-4 text-sm font-medium text-slate-900 lg:px-6">
                {row.feature}
              </td>
              {row.values.map((value, colIdx) => (
                <td
                  key={colIdx}
                  className={`px-4 py-4 lg:px-6 ${
                    highlightColumn !== undefined && colIdx + 1 === highlightColumn
                      ? "bg-primary-50/50"
                      : ""
                  }`}
                >
                  <Badge variant={value}>{row.labels[colIdx]}</Badge>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
