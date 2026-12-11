import { Badge } from "@/components/ui/badge";
import { ColumnsBitacoraOpts } from "@/hooks/dataBitacoraColumns";
import { formatData } from "@/lib/formatters/formatData";
import { BitacoraRecord } from "@/types/bitacoraTable";
import type { CellContext } from "@tanstack/react-table";
import { Ban, Compass, ListRestart, SquareCheckBig, TriangleAlert } from "lucide-react";

const CellStatus = (props: CellContext<BitacoraRecord, unknown>) => {
    const value = String(props.getValue()).trim()
    const color: string | undefined = ColumnsBitacoraOpts.status.find(
        (e) => e.id === formatData(value),
    )?.color;

    return (
        <Badge
            style={{ backgroundColor: color ?? "#f5f5f3", color: "#000" }}
            className="w-full capitalize rounded-full border-none font-display font-bold text-xs focus-visible:outline-none"
        >
            {value === "resuelto" ? (
                <SquareCheckBig />
            ) : value === "pendiente" ? (
                <TriangleAlert />
            ) : value === "dirección" ? (
                <Compass />
            ) : value === "N/A" ? (
                <Ban />
            ) : (
                <ListRestart />
            )}
            <p className="max-w-30 truncate hover:whitespace-normal hover:text-clip hover:max-w-full">{value ? value : "N/A"}</p>
        </Badge>
    )
}

export default CellStatus