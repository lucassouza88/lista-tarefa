import React, { useState } from "react";
import { useSetRecoilState } from "recoil";
import { tasksAtom } from "../atoms/tasksAtom";
import { v4 as uuidv4 } from "uuid";

export default function AddTaskForm() {
  const [text, setText] = useState("");
  const setTasks = useSetRecoilState(tasksAtom);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    const updater = (old) => {
      const updated = [...old, { id: uuidv4(), text: trimmed, isCompleted: false }];
      localStorage.setItem("tasks", JSON.stringify(updated));
      return updated;
    };

    setTasks(updater);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Digite uma nova tarefa"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Adicionar</button>
    </form>
  );
}
