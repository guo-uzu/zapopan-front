"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useTriggerRealtimeDB } from "@/hooks/bitacora/useTriggerRealtimeDB";
import { getReportsToday } from "@/lib/dashboard/getReportsToday";
import { getHighPriorityOpenCount } from "@/lib/dashboard/resumen";

export function HeroSummary() {
  const trigger = useTriggerRealtimeDB();
  const [d, setD] = useState<{ today: number; delta: number; alta: number } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    Promise.all([getReportsToday(), getHighPriorityOpenCount()])
      .then(([r, alta]) => setD({ today: r.today, delta: r.delta, alta }))
      .catch(() => setError(true));
  }, [trigger]);

  const date = new Date().toLocaleDateString("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <section className="bg-uzu-cian pt-10 pb-16">
      <div className="page-frame flex flex-col items-start gap-5">
        <span className="rounded-full bg-black text-white px-4 py-1.5 text-sm inline-block first-letter:uppercase">{date}</span>
        {error ? (
          <p>No se pudieron cargar los datos. Recarga la página.</p>
        ) : (
          <>
            <h1 className="font-display font-bold text-[34px] leading-[1.05] md:text-5xl">
              {d ? (
                <>
                  Hoy entraron <b className="font-extrabold">{d.today}</b> reportes, {Math.abs(d.delta)}%{" "}
                  {d.delta >= 0 ? "más" : "menos"} que ayer.
                </>
              ) : (
                "Cargando…"
              )}
            </h1>
            {d && (
              <span className="rounded-full bg-black text-white px-4 py-1.5 text-sm">
                {d.alta} urgentes siguen abiertos
              </span>
            )}
          </>
        )}
        <div className="flex flex-wrap gap-3">
          <Link href="/bitacora" className="rounded-full bg-black text-white px-6 py-3 text-sm font-semibold whitespace-nowrap">
            Ver casos urgentes →
          </Link>
          <Link href="/mi-bandeja" className="rounded-full bg-white text-black px-6 py-3 text-sm font-semibold whitespace-nowrap">
            Mi bandeja
          </Link>
        </div>
      </div>
    </section>
  );
}
