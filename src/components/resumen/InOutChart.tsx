"use client";
import { useEffect, useState } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { format, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import { getDailyInOut } from "@/lib/dashboard/resumen";
import { Skeleton } from "@/components/ui/skeleton";
import { SectionCard } from "./SectionCard";

type Row = { day: string; recibidos: number; resueltos: number };

export function InOutChart({ from, to }: { from?: Date; to?: Date }) {
  const [data, setData] = useState<Row[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!from || !to) return;
    getDailyInOut(from, to).then(setData).catch(() => setError(true));
  }, [from, to]);

  const dot = (key: "recibidos" | "resueltos", color: string) => {
    const max = Math.max(...(data ?? []).map((r) => r[key]));
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const Dot = ({ cx, cy, payload, index }: any) =>
      payload[key] === max ? <circle key={index} cx={cx} cy={cy} r={5} fill={color} /> : <g key={index} />;
    return Dot;
  };

  return (
    <SectionCard title="Entran vs. resueltos" subtitle="Resueltos se aproxima con la última actualización">
      {error ? (
        <p>No se pudieron cargar los datos. Recarga la página.</p>
      ) : !data ? (
        <Skeleton className="h-60 w-full rounded-2xl" />
      ) : (
        <>
          <div className="mb-3 flex gap-4 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5"><i className="size-2.5 rounded-full bg-[#007ced]" />Recibidos</span>
            <span className="inline-flex items-center gap-1.5"><i className="size-2.5 rounded-full bg-[#572ae7]" />Resueltos</span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
          <LineChart data={data}>
            <CartesianGrid vertical={false} stroke="#e4e4e2" />
            <XAxis
              dataKey="day"
              tickFormatter={(d: string) => format(parseISO(d), "d MMM", { locale: es })}
              tick={{ fontSize: 12, fill: "#5e5e5c" }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#5e5e5c" }} tickLine={false} axisLine={false} width={32} />
            <Tooltip />
            <Line name="Recibidos" dataKey="recibidos" stroke="#007ced" strokeWidth={2.5} dot={dot("recibidos", "#007ced")} />
            <Line name="Resueltos" dataKey="resueltos" stroke="#572ae7" strokeWidth={2.5} dot={dot("resueltos", "#572ae7")} />
          </LineChart>
        </ResponsiveContainer>
        </>
      )}
    </SectionCard>
  );
}
