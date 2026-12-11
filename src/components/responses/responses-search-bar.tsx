import { Input } from "@/components/ui/input";
import { Search, X } from "lucide-react";

type ResponsesSearchBarProps = {
  searchTerm: string;
  handleSearchTerm: (input: string) => void;
};

export const ResponsesSearchBar = ({
  searchTerm,
  handleSearchTerm,
}: ResponsesSearchBarProps) => {
  return (
    <>
      <div>
        <h1 className="font-display font-extrabold text-4xl md:text-5xl">
          Respuestas
        </h1>
        <p className="mt-1 text-uzu-gris">
          Plantillas en dos tonos, listas para copiar.
        </p>
      </div>
      <div className="relative mt-5 max-w-xl">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Buscar por #etiqueta, palabra..."
          className="pl-9 rounded-full bg-white"
          value={searchTerm}
          onChange={(e) => handleSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button
            onClick={() => handleSearchTerm("")}
            className="absolute right-2.5 top-2.5 text-muted-foreground hover:text-black"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        <p className="mt-2 text-xs text-uzu-gris">
          Separa con comas para múltiples búsquedas (ej: obras, alumbrado)
        </p>
      </div>
    </>
  );
};
