import { useEffect, useState } from "react";
import Form from "./components/Form";
import TodoList from "./components/TodoList";
import "bulma/css/bulma.min.css";

function App() {
  const [tareas, setTareas] = useState(() => {
    const guardadas = localStorage.getItem("tareas");
    return guardadas ? JSON.parse(guardadas) : [];
  });

  const [filtro, setFiltro] = useState("todas");

  // Guardar en localStorage
  useEffect(() => {
    localStorage.setItem("tareas", JSON.stringify(tareas));
  }, [tareas]);

  const agregarTarea = (texto) => {
    const nuevaTarea = {
      id: Date.now(),
      texto,
      completada: false,
    };
    setTareas([...tareas, nuevaTarea]);
  };

  const toggleTarea = (id) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id
          ? { ...tarea, completada: !tarea.completada }
          : tarea
      )
    );
  };

  const eliminarTarea = (id) => {
    if (confirm("¿Seguro que querés eliminar esta tarea?")) {
      setTareas(tareas.filter((tarea) => tarea.id !== id));
    }
  };

  const editarTarea = (id, nuevoTexto) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, texto: nuevoTexto } : tarea
      )
    );
  };

  const tareasFiltradas = tareas.filter((tarea) => {
    if (filtro === "completadas") return tarea.completada;
    if (filtro === "pendientes") return !tarea.completada;
    return true;
  });

  return (
    <section className="section is-flex is-justify-content-center is-align-items-center" style={{ minHeight: "100vh", paddingLeft:"500px" }}>
      <div className="container has-text-centered" style={{ maxWidth: "500px" }}>
        <h1 className="title has-text-centered">Gestor de Tareas</h1>

        <Form agregarTarea={agregarTarea} />

        <div className="select mb-4">
          <select onChange={(e) => setFiltro(e.target.value)}>
            <option value="todas">Todas</option>
            <option value="completadas">Completadas</option>
            <option value="pendientes">Pendientes</option>
          </select>
        </div>

        <TodoList
          tareas={tareasFiltradas}
          onToggle={toggleTarea}
          onDelete={eliminarTarea}
          onEdit={editarTarea}
        />
      </div>
    </section>
  );
}

export default App;






