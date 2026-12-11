type Item = { name: string; value: number };

type Props = {
  items: Item[];
  max?: number;
  color?: string;
  showPercent?: boolean;
};

const TOP = 6;

export function RankedBars({ items, max, color = "#00c4ed", showPercent = false }: Props) {
  const sorted = [...items].sort((a, b) => b.value - a.value);
  const rows =
    sorted.length > TOP
      ? [
          ...sorted.slice(0, TOP).map((i) => ({ ...i, other: false })),
          {
            name: `Otras ${sorted.length - TOP}`,
            value: sorted.slice(TOP).reduce((s, i) => s + i.value, 0),
            other: true,
          },
        ]
      : sorted.map((i) => ({ ...i, other: false }));
  const top = max ?? Math.max(1, ...rows.map((r) => r.value));
  const total = items.reduce((s, i) => s + i.value, 0);

  return (
    <div className="flex flex-col gap-3">
      {rows.map((row) => (
        <div key={row.name} className="grid grid-cols-[180px_1fr_90px] gap-3 items-center text-sm">
          <span className="truncate">{row.name}</span>
          <div className="h-3 rounded-full bg-uzu-fondo">
            <div
              className="h-3 rounded-full"
              style={{
                width: `${(row.value / top) * 100}%`,
                backgroundColor: row.other ? "#d9d9d7" : color,
              }}
            />
          </div>
          <span className="font-num font-bold text-right">
            {row.value}
            {showPercent && total > 0 && (
              <span className="font-normal text-uzu-gris">
                {" "}· {Math.round((row.value / total) * 100)}%
              </span>
            )}
          </span>
        </div>
      ))}
    </div>
  );
}
