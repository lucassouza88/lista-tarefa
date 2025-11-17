import React from "react";
import { useRecoilValue } from "recoil";
import { filteredTasksSelector } from "../selectors/filteredTasksSelector";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const tasks = useRecoilValue(filteredTasksSelector);

  if (tasks.length === 0) {
    return <p className="empty">Nenhuma tarefa encontrada.</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((t) => (
        <TaskItem key={t.id} task={t} />
      ))}
    </ul>
  );
}
