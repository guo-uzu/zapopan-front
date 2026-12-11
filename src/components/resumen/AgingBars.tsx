type Props = {
  lt1: number;
  d1to3: number;
  d4to7: number;
  gt7: number;
};

const rows = [
  { key: "lt1", label: "Menos de 1 día", color: "#adecf9" },
  { key: "d1to3", label: "1 a 3 días", color: "#00c4ed" },
  { key: "d4to7", label: "4 a 7 días", color: "#007ced" },
  { key: "gt7", label: "Más de 7 días", color: "#1d1d1b" },
] as const;

export function AgingBars(props: Props) {
  const max = Math.max(1, props.lt1, props.d1to3, props.d4to7, props.gt7);

  return (
    <div className="flex flex-col gap-3">
      {rows.map((row) => {
        const value = props[row.key];
        return (
          <div key={row.key} className="grid grid-cols-[110px_1fr_40px] gap-3 items-center text-sm">
            <span>{row.label}</span>
            <div className="h-3 rounded-full bg-uzu-fondo">
              <div
                className="h-3 rounded-full"
                style={{ width: `${(value / max) * 100}%`, backgroundColor: row.color }}
              />
            </div>
            <span className="font-num font-bold text-right">{value}</span>
          </div>
        );
      })}
    </div>
  );
}
