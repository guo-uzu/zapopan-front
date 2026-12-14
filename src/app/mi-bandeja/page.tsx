"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  type CaseRow,
  getMyOpenCases,
  getMyResolvedToday,
} from "@/lib/dashboard/resumen";
import { Loader } from "@/components/Loader";

const HOUR = 3600_000;
const COLS = [
  { key: "pendiente", label: "Pendiente", bg: "bg-[#fef791]" },
  { key: "en_proceso", label: "En proceso", bg: "bg-[#adecf9]" },
  { key: "direccion", label: "Dirección", bg: "bg-[#bcaaf6]" },
];

const norm = (s: string | null) =>
  (s ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, "_");

const age = (iso: string) => {
  const h = Math.floor((Date.now() - new Date(iso).getTime()) / HOUR);
  return h < 48 ? `${h} h` : `${Math.floor(h / 24)} d`;
};

export default function MiBandejaPage() {
  const [cases, setCases] = useState<CaseRow[]>([]);
  const [resolved, setResolved] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getMyOpenCases().then(setCases),
      getMyResolvedToday().then(setResolved),
    ])
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const isOld = (c: CaseRow) =>
    Date.now() - new Date(c.updated_at).getTime() > 48 * HOUR;
  const old = cases.filter(isOld).length;

  return (
    <div className="flex flex-col gap-3.5">
      {loading && <Loader />}
      <div className="flex flex-wrap gap-3.5">
        <div className="flex-[2_1_400px] bg-uzu-cian rounded-[32px] p-8">
          <h1 className="font-display font-bold text-3xl md:text-[44px] leading-tight tracking-tight">
            Tienes <b>{old} casos</b> con más de 48 h.
          </h1>
        </div>
        <div className="flex-[1_1_180px] bg-white rounded-[32px] p-8">
          <div className="font-display font-bold text-5xl">{cases.length}</div>
          <div className="text-uzu-gris">abiertos tuyos</div>
        </div>
        <div className="flex-[1_1_180px] bg-uzu-lima-c rounded-[32px] p-8">
          <div className="font-display font-bold text-5xl">{resolved}</div>
          <div>resueltos hoy</div>
        </div>
      </div>
      {!loading && (cases.length === 0 ? (
        <p className="text-center text-uzu-gris py-10">
          No tienes casos abiertos.
        </p>
      ) : (
        <div className="flex flex-wrap gap-3.5">
          {COLS.map((col) => {
            const items = cases.filter((c) => norm(c.status) === col.key);
            return (
              <div
                key={col.key}
                className="flex-[1_1_250px] bg-white rounded-[32px] p-4 flex flex-col gap-2.5"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`${col.bg} text-black rounded-full px-3 py-1 text-sm font-semibold`}
                  >
                    {col.label}
                  </span>
                  <span className="text-uzu-gris">{items.length}</span>
                </div>
                {items.map((c) => (
                  <Link
                    key={c.id}
                    href={"/bitacora?id=" + c.id}
                    className="bg-uzu-fondo rounded-[20px] p-3.5 flex flex-col gap-2"
                  >
                    {norm(c.priority) === "alta" && (
                      <span className="self-start bg-[#feaeeb] text-black rounded-full px-2.5 py-0.5 text-xs font-semibold">
                        ▲ Alta
                      </span>
                    )}
                    <p className="line-clamp-2 text-sm">
                      {c.description || "Sin descripción"}
                    </p>
                    <div className="flex items-center justify-between text-xs text-uzu-gris">
                      <span>
                        {[c.folio, c.area].filter(Boolean).join(" · ")}
                      </span>
                      <span
                        className={
                          isOld(c)
                            ? "bg-uzu-rosa-c text-black rounded-full px-2.5 py-0.5"
                            : ""
                        }
                      >
                        {age(c.updated_at)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
