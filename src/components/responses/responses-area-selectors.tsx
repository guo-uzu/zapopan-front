import { Badge } from "../ui/badge";
import { ColumnsBitacoraOpts } from "@/hooks/dataBitacoraColumns";

type ResponsesAreaSelectorsProps = {
  handleTagClick: (tag: string) => void;
  debouncedText: string;
};

export const ResponsesAreaSelectors = ({
  handleTagClick,
  debouncedText,
}: ResponsesAreaSelectorsProps) => {
  const separatedText = debouncedText.split(",").map((e) => e.trim());
  const tags = separatedText
    .filter((e) => e.includes("#"))
    .map((e) => e.slice(1, e.length));
  return (
      <div className="scroller w-full flex flex-row gap-x-2 overflow-x-auto text-sm pb-3">
        {ColumnsBitacoraOpts.area_id
          .filter(
            (area) =>
              !ColumnsBitacoraOpts.excluded_view.find(
                (data) => area.id === data.id,
              ),
          )
          .map((area) => {
            if (tags.includes(area.label))
              return (
                <Badge
                  key={area.value}
                  variant="outline"
                  onClick={() => handleTagClick(area.label)}
                  className="cursor-pointer shrink-0 h-9 px-4 rounded-full bg-black text-white border-0 font-bold"
                >
                  {area.value}
                </Badge>
              );
            return (
              <Badge
                key={area.value}
                variant="outline"
                onClick={() => handleTagClick(area.label)}
                className="cursor-pointer shrink-0 h-9 px-4 rounded-full bg-white hover:bg-uzu-cian-c text-black border-0 font-semibold transition-colors"
              >
                {area.value}
              </Badge>
            );
          })}
      </div>
    );
};
