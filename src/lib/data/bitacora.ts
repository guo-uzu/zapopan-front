import type { FetchData } from "@/types/fetchData";
import { createClient } from "@/utils/supabase/client";
import { accountMap, areaMap, categoryMap, channelMap, mustMap, priorityMap, socialNetworkMap, statusMap } from "../bitacora/maps";
import { formatData } from "../formatters/formatData";
import { formatDate } from "@/utils/bitacora/formatDate";

const supabase = createClient();

const columns = `
  id,
  user_id(full_name),
  created_by_name,
  account_id(name),
  area_id(name),
  category_id(name),
  social_network_id(name),
  channel_id(name),
  priority_id(name),
  status_id(name),
  description,
  link,
  username,
  created_at,
  updated_at,
  latest_updated_user_id(full_name),
  colonia,
  folio,
  observations
`;

export const fetchBitacora = async ({
  pageIndex,
  pageSize,
  idFilter,
  filters,
  globalFilter,
  signal,
  dateRange,
}: FetchData) => {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("User not founded");
  const from = pageIndex * pageSize;
  const to = from + pageSize - 1;
  let query = supabase
    .from("bitacora")
    .select(columns, { count: "exact" })
    .eq("available", true)
    .range(from, to)
    .order("created_at", { ascending: false });

  if (globalFilter) {
    const filter = `%${globalFilter}%`;
    query = query.or(
      `username.ilike.${filter},description.ilike.${filter},colonia.ilike.${filter},observations.ilike.${filter}`
    )
  }
  if (idFilter) query = query.eq("id", idFilter);
  // Each filter may hold several comma-separated ids: rows match any of them ("N/A" = empty column).
  const anyOf = (value: string, column: string, toId: (v: string) => string | number) => {
    const vals = value.split(",").filter((v) => v && v !== "all");
    if (!vals.length) return;
    const ids = vals.filter((v) => v !== "N/A").map(toId);
    if (!vals.includes("N/A")) query = query.in(column, ids);
    else if (!ids.length) query = query.is(column, null);
    else query = query.or(`${column}.is.null,${column}.in.(${ids.join(",")})`);
  };
  anyOf(filters.status, "status_id", (v) => mustMap(statusMap, formatData(v), "status"));
  anyOf(filters.priority, "priority_id", (v) => mustMap(priorityMap, formatData(v), "priority"));
  anyOf(filters.channel, "channel_id", (v) => mustMap(channelMap, formatData(v), "channel"));
  anyOf(filters.socialNetwork, "social_network_id", (v) => mustMap(socialNetworkMap, formatData(v), "social_network"));
  anyOf(filters.category, "category_id", (v) => mustMap(categoryMap, formatData(v), "category"));
  anyOf(filters.area, "area_id", (v) => mustMap(areaMap, formatData(v), "area_responsable"));
  anyOf(filters.account, "account_id", (v) => mustMap(accountMap, v, "account"));
  anyOf(filters.userName, "user_id", (v) => v);

  if (dateRange?.from) {
    const date = new Date(dateRange.from)
    query = query.gte("created_at", formatDate(date));
  }

  if (dateRange?.to) {
    let date = new Date(dateRange.to)
    date.setHours(23, 59, 59)
    query = query.lte("created_at", formatDate(date));
  }
  query = query.abortSignal(signal)
  const { data, error, count } = await query
  if (error) throw error
  return {
    data,
    count,
    from: from + 1,
    to: Math.min(to + 1, count ?? 0)
  }
};
