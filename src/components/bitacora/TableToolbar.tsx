import { Dispatch, SetStateAction } from "react";
import { DateRange } from "react-day-picker";
import type { Table } from "@tanstack/react-table";
import { ListFilter, Plus, Search, Columns3, X } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import FilterUsers from "./filterUsers";
import FilterGroup, { selectedIds } from "./filterDesktop";
import { StatusTabs } from "./StatusTabs";
import { Filters } from "@/types/fetchData";
import { BitacoraRecord } from "@/types/bitacoraTable";
import { ColumnsBitacoraOpts } from "@/hooks/dataBitacoraColumns";
import { CalendarSearch } from "../dashboard/calendar";

// Status lives in the tabs above the toolbar, so it is not repeated here.
const FILTERS = [
  { placeholder: "Cuentas", idFilterItem: "account", idColumnBitacora: "account_id" },
  { placeholder: "Area", idFilterItem: "area", idColumnBitacora: "area_id" },
  { placeholder: "Canal", idFilterItem: "channel", idColumnBitacora: "channel" },
  { placeholder: "Categoría", idFilterItem: "category", idColumnBitacora: "category" },
  { placeholder: "Redes sociales", idFilterItem: "socialNetwork", idColumnBitacora: "social_network" },
  { placeholder: "Prioridad", idFilterItem: "priority", idColumnBitacora: "priority" },
] as const;

type TableToolbarProps = {
  table: Table<BitacoraRecord>;
  filters: Filters;
  setGlobalFilter: Dispatch<SetStateAction<string>>;
  onChangeFilter: (key: string, value: string) => void;
  dateRange: DateRange | undefined;
  setDateRange: Dispatch<SetStateAction<DateRange | undefined>>;
  setOpen: Dispatch<SetStateAction<boolean>>;
};

export const TableToolbar = ({
  table,
  filters,
  setGlobalFilter,
  onChangeFilter,
  dateRange,
  setDateRange,
  setOpen,
}: TableToolbarProps) => {
  const label = (f: (typeof FILTERS)[number], id: string) =>
    id === "N/A"
      ? "Sin dato"
      : (ColumnsBitacoraOpts[f.idColumnBitacora] as { id: string; value: string }[]).find((o) => o.id === id)?.value ?? id;
  const chips = [
    ...FILTERS.filter((f) => selectedIds(filters[f.idFilterItem]).length).map((f) => ({
      key: f.idFilterItem as string,
      text: `${f.placeholder}: ${selectedIds(filters[f.idFilterItem]).map((id) => label(f, id)).join(" o ")}`,
    })),
    ...(selectedIds(filters.userName).length
      ? [{ key: "userName", text: `Usuarios: ${selectedIds(filters.userName).length}` }]
      : []),
  ];
  const activeCount = FILTERS.reduce((n, f) => n + selectedIds(filters[f.idFilterItem]).length, selectedIds(filters.userName).length);

  return (
    <div className="flex flex-col gap-3 mb-4 px-6">
      <StatusTabs filters={filters} onChangeFilter={onChangeFilter} />
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative w-full sm:w-85">
          <Search className="absolute left-4 top-3 size-4 text-uzu-gris" />
          <Input
            placeholder="Buscar folio, colonia o descripción"
            onChange={(e) => setGlobalFilter(String(e.target.value))}
            className="h-10 rounded-full bg-uzu-fondo border-0 pl-10"
          />
        </div>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="h-10 rounded-full gap-2">
              <ListFilter className="size-4" />
              Filtros
              {activeCount > 0 && (
                <span className="grid place-items-center min-w-5 h-5 rounded-full bg-uzu-cian text-xs font-bold">
                  {activeCount}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-[min(560px,92vw)] max-h-[70vh] overflow-y-auto flex flex-col gap-5">
            <FilterUsers filters={filters} onChangeFilter={onChangeFilter} />
            {FILTERS.map((f) => (
              <FilterGroup
                key={f.placeholder}
                title={f.placeholder}
                filterKey={f.idFilterItem}
                options={ColumnsBitacoraOpts[f.idColumnBitacora]}
                filters={filters}
                onChangeFilter={onChangeFilter}
              />
            ))}
          </PopoverContent>
        </Popover>
        <CalendarSearch dateRange={dateRange} onSelect={setDateRange} onChangeFilter={onChangeFilter} />
        <div className="flex-1" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-10 rounded-full gap-2 text-uzu-gris">
              <Columns3 className="size-4" />
              Columnas
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="max-h-80 overflow-y-auto">
            {table
              .getAllLeafColumns()
              .filter((c) => c.getCanHide() && typeof c.columnDef.header === "string")
              .map((c) => (
                <DropdownMenuCheckboxItem
                  key={c.id}
                  checked={c.getIsVisible()}
                  onCheckedChange={(v) => c.toggleVisibility(!!v)}
                  onSelect={(e) => e.preventDefault()}
                >
                  {String(c.columnDef.header)}
                </DropdownMenuCheckboxItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <Button onClick={() => setOpen(true)} className="h-10 rounded-full gap-2 bg-black text-white hover:bg-black/85">
          <Plus className="size-4" />
          Nuevo registro
          <kbd className="rounded bg-white/15 px-1.5 text-[11px]">⌘J</kbd>
        </Button>
      </div>
      {chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-uzu-gris">Filtrando por</span>
          {chips.map((c) => (
            <button
              key={c.key}
              onClick={() => onChangeFilter(c.key, "")}
              aria-label={`Quitar filtro ${c.text}`}
              className="flex items-center gap-1.5 h-8 pl-3.5 pr-2 rounded-full bg-uzu-cian-c font-semibold cursor-pointer"
            >
              {c.text}
              <X className="size-3.5" />
            </button>
          ))}
          <button
            onClick={() => chips.forEach((c) => onChangeFilter(c.key, ""))}
            className="font-semibold text-uzu-cian-o ml-1 cursor-pointer"
          >
            Limpiar todo
          </button>
        </div>
      )}
    </div>
  );
};
