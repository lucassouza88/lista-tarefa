import React from "react";
import { useRecoilState } from "recoil";
import { tasksAtom } from "../atoms/tasksAtom";

export default function TaskItem({ task }) {
  const [tasks, setTasks] = useRecoilState(tasksAtom);

  const toggle = () => {
    const updated = tasks.map((t) =>
      t.id === task.id ? { ...t, isCompleted: !t.isCompleted } : t
    );
    localStorage.setItem("tasks", JSON.stringify(updated));
    setTasks(updated);
  };

  const remove = () => {
    const updated = tasks.filter((t) => t.id !== task.id);
    localStorage.setItem("tasks", JSON.stringify(updated));
    setTasks(updated);
  };

  return (
    <li className="task-item">
      <div className={`task-content ${task.isCompleted ? "completed" : ""}`}>
        {task.text}
      </div>

      <div className="task-actions">
        <button onClick={toggle}>
          {task.isCompleted ? "Desmarcar" : "Concluir"}
        </button>
        <button onClick={remove}>Remover</button>
      </div>
    </li>
  );
}
