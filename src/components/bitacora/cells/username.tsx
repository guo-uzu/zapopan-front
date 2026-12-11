import { Badge } from "@/components/ui/badge";
import { BitacoraRecord, BitacoraTableMeta } from "@/types/bitacoraTable";
import type { CellContext } from "@tanstack/react-table";
import { Ban, CircleUser } from "lucide-react";

const CellUsername = (props: CellContext<BitacoraRecord, unknown>) => {
  const value = String(props.getValue()).trim();
  const globalFilter = props.table.options.meta as BitacoraTableMeta;
  const regex = new RegExp(`(${globalFilter.debouncedGlobal})`, "i");
  const parts =
    value !== "N/A" && globalFilter.debouncedGlobal !== ""
      ? value.split(regex)
      : [value];
  const color = "oklch(57.7% 0.245 27.325)";
  return value === "N/A" ? (
    <Badge
      style={{ color: color }}
      className="w-full capitalize rounded-full border-none bg-current/10 focus-visible:outline-none"
    >
      <Ban />
      <p className="max-w-30 truncate hover:whitespace-normal hover:text-clip hover:max-w-full">
        {value ? value : "N/A"}
      </p>
    </Badge>
  ) : (
    <p className="flex items-center gap-2">
      <CircleUser className="shrink-0" size={18} />
      {parts.map((e, i) =>
        globalFilter.debouncedGlobal !== "" && regex.test(e) ? (
          <span key={i} className="bg-sky-200">{e}</span>
        ) : (
          <span key={i} className="hyphens-auto">{e}</span>
        ),
      )}
    </p>
  );
};

export default CellUsername;
