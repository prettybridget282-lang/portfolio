/*
  A competitor comparison in the case-study system (9 Dec, NINO + Move Naija V1):
  hairline rows like her "Before it shipped" timeline, label column Medium 14
  ink, values Regular 16/26 muted; ✓ / – for yes/no. Scrolls sideways on a
  narrow phone instead of squashing.
*/
export function CompareTable({ corner, columns, rows }: { corner?: string; columns: string[]; rows: { label: string; values: (string | boolean)[] }[] }) {
  const cell = "py-3 pr-4 align-top";
  return (
    <div className="relative overflow-x-auto">
      <table className="w-full min-w-[480px] border-collapse text-left">
        <thead>
          <tr className="border-b border-[var(--cs-f3f3f5,#f3f3f5)]">
            <th scope="col" className={`${cell} w-[34%] whitespace-nowrap text-sm font-medium leading-[26px] text-[var(--cs-908f92,#908f92)]`}>
              {corner ?? <span className="sr-only">Feature</span>}
            </th>
            {columns.map((c, i) => (
              <th key={c} scope="col" className={`${cell} text-sm font-medium leading-[26px] ${i === 0 ? "text-[var(--cs-101011,#101011)]" : "text-[var(--cs-59595a,#59595a)]"}`}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-[var(--cs-f3f3f5,#f3f3f5)]">
              <th scope="row" className={`${cell} text-sm font-medium leading-[26px] text-[var(--cs-101011,#101011)]`}>
                {r.label}
              </th>
              {r.values.map((v, i) => (
                <td key={i} className={`${cell} text-base leading-[26px] text-[var(--cs-59595a,#59595a)]`}>
                  {typeof v === "string" ? v : v ? (
                    <><span aria-hidden="true" className="text-[var(--cs-101011,#101011)]">✓</span><span className="sr-only">Yes</span></>
                  ) : (
                    <><span aria-hidden="true">–</span><span className="sr-only">No</span></>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
