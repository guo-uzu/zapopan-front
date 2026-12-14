"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { subDays } from "date-fns";
import { AppShell } from "@/components/app-shell";
import { CalendarSearch } from "@/components/dashboard/calendar";
import { HeroSummary } from "@/components/resumen/HeroSummary";
import { AttentionTable } from "@/components/resumen/AttentionTable";
import { InOutChart } from "@/components/resumen/InOutChart";
import { KpiCard } from "@/components/resumen/KpiCard";
import { SectionCard } from "@/components/resumen/SectionCard";
import { RankedBars } from "@/components/resumen/RankedBars";
import { StatusBar } from "@/components/resumen/StatusBar";
import { AgingBars } from "@/components/resumen/AgingBars";
import { Skeleton } from "@/components/ui/skeleton";
import DownloadChartBtn from "@/components/dashboard/download-chart-btn";
import useDashboardData from "@/hooks/dashboard/useDashboardData";
import { useDateRange } from "@/hooks/dashboard/useDateRange";
import { useTriggerRealtimeDB } from "@/hooks/bitacora/useTriggerRealtimeDB";
import { getDashboardCategory } from "@/hooks/fetch-data";
import { getDashboardAreaEstatal } from "@/lib/dashboard/getDashboardAreaEstatal";
import { getDashboardReportesPorDependencias } from "@/lib/dashboard/getDashboardReportesPorDependencia";
import { getGlobalReports } from "@/lib/dashboard/getGlobalReports";
import { getUserReports } from "@/lib/dashboard/getUserReports";
import { getHighPriorityOpenCount, getOpenAging } from "@/lib/dashboard/resumen";
import { formatDateUI } from "@/lib/formatters/date";

type Counts = {
  count_resuelto: number;
  count_pendiente: number;
  count_en_proceso: number;
  count_direccion: number;
};
type Aging = Awaited<ReturnType<typeof getOpenAging>>;

const ERR = "No se pudieron cargar los datos. Recarga la página.";
const items = (d: { name: string; n_reports: string }[]) =>
  d.map((r) => ({ name: r.name, value: Number(r.n_reports) }));

export default function DashboardClients() {
  const { dateRange, setDateRange, from, to } = useDateRange({
    defaultFrom: subDays(new Date(), 7),
  });
  const trigger = useTriggerRealtimeDB();

  const category = useDashboardData(getDashboardCategory, dateRange);
  const estatal = useDashboardData(getDashboardAreaEstatal, dateRange);
  const deps = useDashboardData(getDashboardReportesPorDependencias, dateRange);

  const [global, setGlobal] = useState<Counts | null>(null);
  const [mine, setMine] = useState<Counts | null>(null);
  const [aging, setAging] = useState<Aging | null>(null);
  const [alta, setAlta] = useState<number | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    Promise.all([getGlobalReports({ from, to }), getUserReports({ from, to }), getOpenAging(), getHighPriorityOpenCount()])
      .then(([g, u, a, h]) => {
        setAlta(h);
        setGlobal(g);
        setMine(u);
        setAging(a);
      })
      .catch(() => setError(true));
  }, [trigger, from, to]);

  const recibidos = global
    ? global.count_resuelto + global.count_pendiente + global.count_en_proceso + global.count_direccion
    : 0;
  const abiertos = global ? global.count_pendiente + global.count_en_proceso + global.count_direccion : 0;
  const counts = (c: Counts) => ({
    resuelto: c.count_resuelto,
    en_proceso: c.count_en_proceso,
    pendiente: c.count_pendiente,
    direccion: c.count_direccion,
  });
  const dateFrom = formatDateUI(dateRange?.from);
  const dateTo = formatDateUI(dateRange?.to);
  const ready = (d: typeof deps) => !d.loading && !d.error && d.data.length > 0;
  const list = (d: typeof deps, props: { showPercent?: boolean; color?: string } = {}) =>
    d.error ? <p>{ERR}</p> : d.loading ? <Skeleton className="h-40 w-full rounded-2xl" /> : <RankedBars items={items(d.data)} {...props} />;

  // Full-screen loader only on first load; later date changes fall back to the per-card skeletons.
  const booting = (!global && !error) || category.loading || estatal.loading || deps.loading;

  return (
    <AppShell>
      {booting && (
        <div role="status" aria-live="polite" className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-white text-black font-bold text-sm">
          <svg className="cargando-u w-14 h-auto" viewBox="0 0 877.88 851.94" aria-hidden="true">
            <path fill="currentColor" d="M877.88,413c0,242.03-196.91,438.94-438.94,438.94S0,655.03,0,413V0h287.3v413c0,83.61,68.03,151.64,151.64,151.64s151.63-68.03,151.63-151.64V0h287.31V413Z" />
          </svg>
          <span>Cargando…</span>
        </div>
      )}
      <HeroSummary />
      <div className="page-frame -mt-7 pb-16 flex flex-col gap-5">
        <div className="flex items-center gap-3 rounded-full bg-white px-5 py-2.5">
          <CalendarSearch dateRange={dateRange} onSelect={setDateRange} />
          <p className="text-sm text-uzu-gris">
            {formatDateUI(dateRange?.from)} – {formatDateUI(dateRange?.to)}
          </p>
        </div>
        {error && <p>{ERR}</p>}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3.5">
          <KpiCard label="Recibidos" value={global ? recibidos : "…"} />
          <KpiCard label="Abiertos ahora" value={global ? abiertos : "…"} />
          <KpiCard label="Alta prioridad" tone="dark" value={alta ?? "…"} note="casos abiertos" />
          <KpiCard label="Resueltos" tone="tint" value={global ? global.count_resuelto : "…"} />
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-4.5">
          <AttentionTable />
          <InOutChart from={dateRange?.from} to={dateRange?.to} />
        </div>
        <SectionCard
          title="¿Quién tiene más pendiente?"
          action={ready(deps) && <DownloadChartBtn data={deps.data} title="Reportes por dependencias" dateFrom={dateFrom} dateTo={dateTo} />}
        >
          {list(deps)}
        </SectionCard>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-4.5">
          <SectionCard title="Estado de lo recibido">
            {global && aging ? (
              <div className="flex flex-col gap-6">
                <StatusBar counts={counts(global)} />
                <AgingBars {...aging} />
              </div>
            ) : (
              <Skeleton className="h-40 w-full rounded-2xl" />
            )}
          </SectionCard>
          <SectionCard
            title="Temas"
            action={ready(category) && <DownloadChartBtn data={category.data} title="Solicitudes recibidas" dateFrom={dateFrom} dateTo={dateTo} />}
          >
            {list(category, { showPercent: true })}
          </SectionCard>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-4.5">
          <SectionCard
            title="Reportes externos"
            action={ready(estatal) && <DownloadChartBtn data={estatal.data} title="Reportes externos" dateFrom={dateFrom} dateTo={dateTo} />}
          >
            {list(estatal, { color: "#572ae7" })}
          </SectionCard>
          <section className="rounded-[32px] bg-black text-white p-7 flex flex-col gap-4">
            <h2 className="font-display font-semibold text-2xl">Tu semana</h2>
            {mine ? (
              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    ["Resueltos", mine.count_resuelto],
                    ["En proceso", mine.count_en_proceso],
                    ["Pendientes", mine.count_pendiente],
                    ["Dirección", mine.count_direccion],
                  ] as const
                ).map(([l, v]) => (
                  <div key={l}>
                    <p className="lbl" style={{ color: "#adecf9" }}>{l}</p>
                    <p className="font-num font-extrabold text-4xl">{v}</p>
                  </div>
                ))}
              </div>
            ) : (
              <Skeleton className="h-24 w-full rounded-2xl" />
            )}
            <Link href="/mi-bandeja" className="self-start rounded-full bg-uzu-cian text-black px-6 py-3 text-sm font-semibold">
              Ir a mi bandeja →
            </Link>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
