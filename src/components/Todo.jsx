import { useState } from "react";

function Todo({ tarea, onToggle, onDelete, onEdit }) {
  const [editando, setEditando] = useState(false);
  const [texto, setTexto] = useState(tarea.texto);

  const guardarEdicion = () => {
    if (texto.trim() === "") return;
    onEdit(tarea.id, texto);
    setEditando(false);
  };

  return (
    <div className="box">
      <div className="level">
        <div className="level-left">
          <input
            type="checkbox"
            checked={tarea.completada}
            onChange={() => onToggle(tarea.id)}
          />
          {editando ? (
            <input
              className="input ml-2"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
            />
          ) : (
            <span
              className="ml-2"
              style={{
                textDecoration: tarea.completada ? "line-through" : "none",
              }}
            >
              {tarea.texto}
            </span>
          )}
        </div>

        <div className="level-right">
          {editando ? (
            <button
              className="button is-small is-success mr-2"
              onClick={guardarEdicion}
            >
              Guardar
            </button>
          ) : (
            <button
              className="button is-small is-warning mr-2"
              onClick={() => setEditando(true)}
            >
              Editar
            </button>
          )}

          <button
            className="button is-small is-danger"
            onClick={() => onDelete(tarea.id)}
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}

export default Todo;




