"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useTriggerRealtimeDB } from "@/hooks/bitacora/useTriggerRealtimeDB";
import { getAttentionRequired, type CaseRow } from "@/lib/dashboard/resumen";
import { Skeleton } from "@/components/ui/skeleton";
import { SectionCard } from "./SectionCard";

export function AttentionTable() {
  const trigger = useTriggerRealtimeDB();
  const [d, setD] = useState<{ rows: CaseRow[]; total: number } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    getAttentionRequired().then(setD).catch(() => setError(true));
  }, [trigger]);

  return (
    <SectionCard
      title="Requieren atención"
      subtitle={d ? `${d.total} casos abiertos sin movimiento` : undefined}
      className="ring-2 ring-uzu-cian"
      action={
        <Link href="/bitacora" className="text-sm font-semibold underline">
          Ver todos
        </Link>
      }
    >
      {error ? (
        <p>No se pudieron cargar los datos. Recarga la página.</p>
      ) : !d ? (
        <Skeleton className="h-48 w-full rounded-2xl" />
      ) : (
        <table className="w-full table-fixed text-sm">
          <thead>
            <tr className="lbl text-left">
              <th className="py-2">Caso</th>
              <th className="hidden w-[38%] sm:table-cell">Dependencia</th>
              <th className="w-24 whitespace-nowrap text-right">Sin mover</th>
            </tr>
          </thead>
          <tbody>
            {d.rows.map((r) => (
              <tr key={r.id} className="border-t border-uzu-linea h-11">
                <td className="py-2 pr-2 truncate" title={r.description || r.folio || "Sin descripción"}>
                  <Link href={`/bitacora?id=${r.id}`} className="block truncate hover:underline">
                    {r.description || r.folio || "Sin descripción"}
                  </Link>
                </td>
                <td className="hidden pr-2 truncate sm:table-cell" title={r.area ?? "—"}>{r.area ?? "—"}</td>
                <td className="w-24 whitespace-nowrap text-right">
                  <span className="inline-block whitespace-nowrap rounded-full bg-uzu-rosa-c px-3 py-1 font-num font-bold">
                    {Math.floor((Date.now() - new Date(r.updated_at).getTime()) / 86400000)} d
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </SectionCard>
  );
}
