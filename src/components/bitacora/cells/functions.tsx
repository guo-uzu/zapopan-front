"use client"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { ymdFromIso } from "@/lib/bitacora/dates";
import { deleteRowBitacora } from "@/lib/bitacora/deleteRow";
import { formatData } from "@/lib/formatters/formatData";
import { BitacoraRecord, BitacoraTableMeta } from "@/types/bitacoraTable";
import type { CellContext } from "@tanstack/react-table";
import { Pencil, Trash } from "lucide-react";
import { toast } from "sonner";

const CellFunctions = (props: CellContext<BitacoraRecord, unknown>) => {
  const deleteRowBitacoraHandler = (id: string) => {
    toast.promise(deleteRowBitacora(id), {
      loading: "Eliminando registro...",
      success: () => {
        const meta = props.table.options.meta as BitacoraTableMeta
        meta.setManualRefresh(prev => prev + 1)
        return "Registro eliminado correctamente."
      },
      error: "Error eliminado este registro, intente nuevamente más tarde.",
      position: "top-center",
    });
  };
  const handleClick = () => {
    const data: BitacoraRecord = props.row.original;
    // 1. Cast the meta to your custom interface
    const meta = props.table.options.meta as
      | BitacoraTableMeta
      | undefined;
    if (!meta) {
      return
    }
    meta?.setDefaultData({
      id: data.id,
      username: data.username,
      created_at: ymdFromIso(data.created_at),
      account: formatData(data.account_id?.name ?? ""),
      channel: formatData(data.channel_id?.name ?? ""),
      link: data.link,
      category: formatData(data.category_id?.name ?? ""),
      // Typo fix from before:
      area_responsable: formatData(
        data.area_id?.name ?? "",
      ),
      description: data.description,
      colonia: data.colonia,
      social_network: formatData(
        data.social_network_id?.name ?? "",
      ),
      priority: formatData(data.priority_id?.name ?? ""),
      status: formatData(data.status_id?.name ?? ""),
      folio: data.folio,
      observations: data.observations,
    });
    meta?.handleToEdit();
    meta?.handleOpenForm();
  };
  return (
    <div className="w-full flex items-center justify-center gap-1 md:opacity-0 md:group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
      <button
        onClick={handleClick}
        aria-label="Editar"
        className="p-2 cursor-pointer bg-uzu-cian-c text-black hover:bg-uzu-cian transition-colors rounded-full"
      >
        <Pencil size={17} />
      </button>
      <div >
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <button aria-label="Eliminar" className="p-2 cursor-pointer bg-red-100 text-red-700 hover:bg-red-200 transition-colors rounded-full">
              <Trash size={17} />
            </button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                ¿Estás completamente seguro?
              </AlertDialogTitle>
              <AlertDialogDescription>
                Estás por eliminar un registro de la
                bitácora. Esta acción no se puede
                deshacer.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="cursor-pointer">
                Cancelar
              </AlertDialogCancel>
              <AlertDialogAction
                className="cursor-pointer"
                onClick={() => deleteRowBitacoraHandler(props.row.original.id)}
              >
                Continuar
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}

export default CellFunctions
