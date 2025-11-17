import { useRecoilState } from "recoil";
import { filterAtom } from "../atoms/filterAtom";

export default function TaskFilter() {
  const [filter, setFilter] = useRecoilState(filterAtom);

  return (
    <div className="filter-group">
      <button disabled={filter === "all"} onClick={() => setFilter("all")}>
        Todas
      </button>
      <button disabled={filter === "completed"} onClick={() => setFilter("completed")}>
        Concluídas
      </button>
      <button disabled={filter === "pending"} onClick={() => setFilter("pending")}>
        Pendentes
      </button>
    </div>
  );
}
