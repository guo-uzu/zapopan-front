import { ColumnsBitacoraOpts } from "@/hooks/dataBitacoraColumns";
import type { Filters } from "@/types/fetchData";

const TABS = [{ id: "all", value: "Todos", color: "" }, ...ColumnsBitacoraOpts.status];

type StatusTabsProps = {
  filters: Filters;
  onChangeFilter: (key: string, value: string) => void;
};

export const StatusTabs = ({ filters, onChangeFilter }: StatusTabsProps) => {
  const current = filters.status || "all";
  return (
    <div role="tablist" aria-label="Estatus" className="flex flex-wrap gap-2 mb-4">
      {TABS.map((t) => {
        const active = current === t.id;
        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChangeFilter("status", t.id)}
            className={`flex items-center gap-2 h-10 px-4 rounded-full text-sm font-semibold cursor-pointer transition-colors ${
              active ? "bg-black text-white" : "bg-uzu-fondo hover:bg-uzu-cian-c"
            }`}
          >
            {t.color && (
              <i
                className="size-2.5 rounded-full ring-1 ring-black/15"
                style={{ backgroundColor: t.color }}
              />
            )}
            {t.value}
          </button>
        );
      })}
    </div>
  );
};
