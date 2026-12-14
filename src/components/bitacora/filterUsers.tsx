import useFetchUsers from "@/hooks/bitacora/useFetchUsers";
import type { Filters } from "@/types/fetchData";
import FilterGroup from "./filterDesktop";

const FilterUsers = ({ filters, onChangeFilter }: { filters: Filters, onChangeFilter: (key: string, value: string) => void }) => {
  const users = useFetchUsers() ?? [];
  return (
    <FilterGroup
      title="Usuarios"
      filterKey="userName"
      options={users.map((u) => ({ id: u.id, value: u.full_name }))}
      filters={filters}
      onChangeFilter={onChangeFilter}
    />
  );
};
export default FilterUsers
