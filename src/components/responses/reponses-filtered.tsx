import { Card } from "../ui/card";
import type { ResponseFromAPI } from "@/types/respuestas";
import { formatDataFrom } from "@/lib/formatters/responses";
import { Copy, Hash } from "lucide-react";
import { Badge } from "../ui/badge";
import { Skeleton } from "../ui/skeleton";

const Tone = ({
  label,
  text,
  onCopy,
  className,
}: {
  label: string;
  text: string;
  onCopy: (text: string) => void;
  className: string;
}) => (
  <div className={`rounded-[18px] p-3.5 flex flex-col gap-2 ${className}`}>
    <div className="flex items-center justify-between">
      <span className="font-display font-bold text-[11px] uppercase tracking-wider">{label}</span>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onCopy(text);
        }}
        className="flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-black text-white text-xs font-bold cursor-pointer"
      >
        <Copy className="size-3.5" />
        Copiar
      </button>
    </div>
    <p className="line-clamp-3 text-sm leading-relaxed text-uzu-tinta">{text}</p>
  </div>
);

type ResponsesFilteredProps = {
  upperMenu: boolean;
  responses: ResponseFromAPI[];
  handleViewDialog: (item: ResponseFromAPI) => void;
  handleTagClick: (tag: string) => void;
  handleCopyText: (text: string) => void;
  isSearching: boolean;
  isFetchingResponses: boolean;
};

export const ResponsesFiltered = ({
  upperMenu,
  responses,
  handleViewDialog,
  handleTagClick,
  handleCopyText,
  isSearching,
  isFetchingResponses,
}: ResponsesFilteredProps) => {
  if (isSearching || isFetchingResponses)
    return <Skeleton className="w-full h-[800px]" />;

  if (upperMenu)
    return (
      <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {responses.map((response) => (
          <Card
            onClick={() => handleViewDialog(response)}
            key={response.id}
            className="cursor-pointer gap-3 rounded-[28px] border-0 shadow-none p-5 transition-shadow hover:shadow-md"
          >
            <h3 className="font-display font-bold text-lg leading-tight line-clamp-2">
              {response.title}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {response.labels_areas?.map((tag) => (
                <Badge
                  key={tag.value}
                  variant="secondary"
                  className="cursor-pointer hover:bg-zinc-200/80 transition-colors px-2.5 py-0.5 text-xs font-semibold"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTagClick(tag.label);
                  }}
                >
                  <Hash className="w-3 h-3 mr-1 opacity-50" />
                  {tag.label}
                </Badge>
              ))}
            </div>
            <Tone
              label="Tono JJF"
              text={response.description_jjf}
              onCopy={handleCopyText}
              className="bg-uzu-tinte text-[#005f7a]"
            />
            <Tone
              label="Gobierno de Zapopan"
              text={response.description_gob}
              onCopy={handleCopyText}
              className="bg-uzu-fondo text-uzu-gris"
            />
            <div className="flex justify-between text-xs text-uzu-gris">
              <span className="truncate max-w-[60%]">{response.full_name}</span>
              <span>{formatDataFrom(response.created_at)}</span>
            </div>
          </Card>
        ))}
      </div>
    );
};
