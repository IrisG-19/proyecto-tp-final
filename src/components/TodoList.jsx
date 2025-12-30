import Todo from "./Todo";

function TodoList({ tareas, onToggle, onDelete, onEdit }) {
  if (tareas.length === 0) {
    return <p>No hay tareas aún</p>;
  }

  return (
    <div>
      {tareas.map((tarea) => (
        <Todo
          key={tarea.id}
          tarea={tarea}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

export default TodoList;

