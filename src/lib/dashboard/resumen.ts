import { createClient } from "@/utils/supabase/client";

const supabase = createClient();
const TZ = "America/Mexico_City";
const OPEN = [0, 1, 3];
const HIGH = 2;
const HOUR = 3600_000;

export type CaseRow = {
  id: string;
  description: string | null;
  colonia: string | null;
  folio: string | null;
  created_at: string;
  updated_at: string;
  area: string | null;
  status: string | null;
  priority: string | null;
  network: string | null;
  account: string | null;
};

const cols =
  "id, description, colonia, folio, created_at, updated_at, area_id(name), status_id(name), priority_id(name), social_network_id(name), account_id(name)";

const name = (v: unknown): string | null =>
  ((Array.isArray(v) ? v[0] : v) as { name?: string } | null)?.name ?? null;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const toRow = (r: any): CaseRow => ({
  id: r.id,
  description: r.description,
  colonia: r.colonia,
  folio: r.folio,
  created_at: r.created_at,
  updated_at: r.updated_at,
  area: name(r.area_id),
  status: name(r.status_id),
  priority: name(r.priority_id),
  network: name(r.social_network_id),
  account: name(r.account_id),
});

const dayKey = (d: Date | string) =>
  new Date(d).toLocaleDateString("en-CA", { timeZone: TZ });

const userId = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("User not founded");
  return user.id;
};

export const getAttentionRequired = async (): Promise<{ rows: CaseRow[]; total: number }> => {
  const { data, error, count } = await supabase
    .from("bitacora")
    .select(cols, { count: "exact" })
    .eq("available", true)
    .eq("priority_id", HIGH)
    .in("status_id", OPEN)
    .lt("updated_at", new Date(Date.now() - 48 * HOUR).toISOString())
    .order("updated_at", { ascending: true })
    .limit(5);
  if (error) throw error;
  return { rows: (data ?? []).map(toRow), total: count ?? 0 };
};

export const getHighPriorityOpenCount = async (): Promise<number> => {
  const { count, error } = await supabase
    .from("bitacora")
    .select("id", { head: true, count: "exact" })
    .eq("available", true)
    .eq("priority_id", HIGH)
    .in("status_id", OPEN);
  if (error) throw error;
  return count ?? 0;
};

export const getOpenAging = async (): Promise<{ lt1: number; d1to3: number; d4to7: number; gt7: number }> => {
  const { data, error } = await supabase
    .from("bitacora")
    .select("created_at")
    .eq("available", true)
    .in("status_id", OPEN);
  if (error) throw error;
  const a = { lt1: 0, d1to3: 0, d4to7: 0, gt7: 0 };
  for (const { created_at } of data ?? []) {
    const days = (Date.now() - new Date(created_at).getTime()) / (24 * HOUR);
    if (days < 1) a.lt1++;
    else if (days <= 3) a.d1to3++;
    else if (days <= 7) a.d4to7++;
    else a.gt7++;
  }
  return a;
};

export const getDailyInOut = async (
  from: Date,
  to: Date
): Promise<{ day: string; recibidos: number; resueltos: number }[]> => {
  const start = new Date(`${dayKey(from)}T00:00:00-06:00`).toISOString();
  const end = new Date(new Date(`${dayKey(to)}T00:00:00-06:00`).getTime() + 24 * HOUR).toISOString();
  const [rec, res] = await Promise.all([
    supabase.from("bitacora").select("created_at").eq("available", true).gte("created_at", start).lt("created_at", end),
    supabase
      .from("bitacora")
      .select("updated_at")
      .eq("available", true)
      .eq("status_id", 2)
      .gte("updated_at", start)
      .lt("updated_at", end),
  ]);
  if (rec.error) throw rec.error;
  if (res.error) throw res.error;
  const days = new Map<string, { day: string; recibidos: number; resueltos: number }>();
  for (let t = new Date(start).getTime(); t < new Date(end).getTime(); t += 24 * HOUR) {
    const day = dayKey(new Date(t + 12 * HOUR));
    days.set(day, { day, recibidos: 0, resueltos: 0 });
  }
  for (const r of rec.data ?? []) {
    const d = days.get(dayKey(r.created_at));
    if (d) d.recibidos++;
  }
  for (const r of res.data ?? []) {
    const d = days.get(dayKey(r.updated_at));
    if (d) d.resueltos++;
  }
  return [...days.values()];
};

export const getMyOpenCases = async (): Promise<CaseRow[]> => {
  const { data, error } = await supabase
    .from("bitacora")
    .select(cols)
    .eq("available", true)
    .eq("user_id", await userId())
    .in("status_id", OPEN)
    .order("updated_at", { ascending: true });
  if (error) throw error;
  return (data ?? []).map(toRow);
};

export const getMyResolvedToday = async (): Promise<number> => {
  const { count, error } = await supabase
    .from("bitacora")
    .select("id", { head: true, count: "exact" })
    .eq("available", true)
    .eq("user_id", await userId())
    .eq("status_id", 2)
    .gte("updated_at", new Date(`${dayKey(new Date())}T00:00:00-06:00`).toISOString());
  if (error) throw error;
  return count ?? 0;
};
