type Key = "resuelto" | "en_proceso" | "pendiente" | "direccion";

const segments: { key: Key; label: string; color: string }[] = [
  { key: "resuelto", label: "✓ Resuelto", color: "#daf583" },
  { key: "en_proceso", label: "↻ En proceso", color: "#adecf9" },
  { key: "pendiente", label: "! Pendiente", color: "#fef791" },
  { key: "direccion", label: "→ Dirección", color: "#bcaaf6" },
];

type Props = { counts: Record<Key, number> };

export function StatusBar({ counts }: Props) {
  const total = segments.reduce((s, seg) => s + counts[seg.key], 0);

  return (
    <div>
      <div className="flex gap-0.5 h-11 rounded-2xl overflow-hidden">
        {segments.map((seg) => {
          const pct = total ? (counts[seg.key] / total) * 100 : 0;
          return (
            <div
              key={seg.key}
              className="flex items-center justify-center font-num font-bold text-sm min-w-0"
              style={{ flex: counts[seg.key], backgroundColor: seg.color }}
            >
              {pct >= 8 && `${Math.round(pct)}%`}
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-2 mt-3">
        {segments.map((seg) => (
          <span
            key={seg.key}
            className="rounded-full px-2.5 py-1 font-display font-bold text-xs text-black"
            style={{ backgroundColor: seg.color }}
          >
            {seg.label} {counts[seg.key]}
          </span>
        ))}
      </div>
    </div>
  );
}
