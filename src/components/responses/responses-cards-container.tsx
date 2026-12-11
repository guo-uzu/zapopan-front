import { Dispatch, SetStateAction } from "react";
import { Card, CardHeader } from "../ui/card";
import { ColumnsBitacoraOpts } from "@/hooks/dataBitacoraColumns";

type ResponsesCardContainerProps = {
  upperMenu: boolean;
  handleTagClick: (tag: string) => void;
  setUpperMenu: Dispatch<SetStateAction<boolean>>;
};

export const ResponsesCardContainer = ({
  upperMenu,
  handleTagClick,
  setUpperMenu,
}: ResponsesCardContainerProps) => {
  if (!upperMenu)
    return (
      <div className={`flex flex-col gap-6 mb-10`}>
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {ColumnsBitacoraOpts.area_id
            .filter(
              (area) =>
                !ColumnsBitacoraOpts.excluded_view.find(
                  (data) => area.id === data.id,
                ),
            )
            .map((area) => (
              <Card
                key={area.value}
                onClick={() => {
                  handleTagClick(area.label);
                  setUpperMenu((prev) => !prev);
                }}
                className="bg-uzu-fondo rounded-[20px] px-5 py-4 font-semibold transition-colors hover:bg-uzu-cian-c border-0 shadow-none ring-0 gap-0"
              >
                <CardHeader>{area.value}</CardHeader>
              </Card>
            ))}
        </div>
      </div>
    );
};
