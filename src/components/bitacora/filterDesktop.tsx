import type { Filters } from "@/types/fetchData";

type Option = { id: string; value: string };

// A filter holds its selected ids as one comma-separated string; rows match ANY of them.
export const selectedIds = (v: string) => v.split(",").filter((x) => x && x !== "all");

const FilterGroup = ({
  title,
  filterKey,
  options,
  filters,
  onChangeFilter,
}: {
  title: string;
  filterKey: keyof Filters;
  options: Option[];
  filters: Filters;
  onChangeFilter: (key: string, value: string) => void;
}) => {
  const selected = selectedIds(filters[filterKey]);
  const toggle = (id: string) =>
    onChangeFilter(
      filterKey,
      (selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id]).join(","),
    );
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 font-display font-bold text-[11px] uppercase tracking-wider text-uzu-gris">
        {title}
      </legend>
      <div className="flex flex-wrap gap-1.5">
        {[...options, { id: "N/A", value: "Sin dato" }].map((o) => {
          const on = selected.includes(o.id);
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(o.id)}
              className={`h-8 px-3 rounded-full text-sm font-semibold cursor-pointer transition-colors ${
                on ? "bg-black text-white" : "bg-uzu-fondo hover:bg-uzu-cian-c"
              }`}
            >
              {o.value}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
};

export default FilterGroup;
