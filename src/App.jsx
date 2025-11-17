import "./App.css";
import AddTaskForm from "./components/AddTaskForm";
import TaskFilter from "./components/TaskFilter";
import TaskList from "./components/TaskList";

export default function App() {
  return (
    <div className="container">
      <h1>Lista de Tarefas</h1>
      <AddTaskForm />
      <TaskFilter />
      <TaskList />
    </div>
  );
}
