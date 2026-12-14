"use client"
/**
 * @import BitacoraTable are the types of Bitacora
 * @import useReact, ColumnDef, ... are parts of tanstack library to use them in filters, visibility and basically certain actions of the table
 * @param data is the data fetched from supabase of the bitacora
 * @param columns are the columns that is defined in columns/bitacora.tsx.
 * @returns useBitacoraTable a custom hook to create the table and mantain the whole table in one place
 */

import { useEffect, useState } from "react";
import { BitacoraRecord, BitacoraTableMeta } from "@/types/bitacoraTable";
import {
  useReactTable,
  ColumnDef,
  getCoreRowModel,
  VisibilityState,
} from "@tanstack/react-table";

interface ColumnFilter {
  id: string;
  value: unknown;
}

type ColumnFilterState = ColumnFilter[];

// Secondary columns start hidden; the toolbar's "Columnas" menu brings them back.
const HIDDEN_BY_DEFAULT: VisibilityState = Object.fromEntries(
  ["Nombre", "Cuenta", "Canal", "Categoría", "Red social", "Usuario", "Enlace", "Colonia", "created_at", "Observaciones"].map((id) => [id, false]),
);

const COLUMNS_KEY = "bitacora_columns";

const useBitacoraTable = (
  data: BitacoraRecord[],
  columns: ColumnDef<BitacoraRecord, unknown>[],
  meta: BitacoraTableMeta,
) => {
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(
    HIDDEN_BY_DEFAULT,
  );
  // Read after mount so the server and first client render match.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(COLUMNS_KEY);
      if (saved) setColumnVisibility(JSON.parse(saved));
    } catch {
      localStorage.removeItem(COLUMNS_KEY);
    }
  }, []);
  const [columnFilters, setColumnFilters] = useState<ColumnFilterState>([]);

  const table = useReactTable({
    data: data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onColumnVisibilityChange: (updater) =>
      setColumnVisibility((prev) => {
        const next = typeof updater === "function" ? updater(prev) : updater;
        localStorage.setItem(COLUMNS_KEY, JSON.stringify(next));
        return next;
      }),
    globalFilterFn: "includesString",
    columnResizeMode: "onChange",
    debugTable: true,
    debugHeaders: true,
    debugColumns: true,
    onColumnFiltersChange: setColumnFilters,
    state: {
      columnVisibility,
      columnFilters,
    },
    meta,
    manualPagination: true,
    manualFiltering: true,
  });
  return { table };
};

export default useBitacoraTable;
