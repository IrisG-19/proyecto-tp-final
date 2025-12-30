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
    <div className="box" style={{ borderRadius: '8px', marginBottom: '10px' }}>
      <div className="level is-mobile">
        <div className="level-left">
          <input
            type="checkbox"
            checked={tarea.completada}
            onChange={() => onToggle(tarea.id)} style={{ width: "18px", height: "18px" }}
          />
          {editando ? (
            <input
              className="input ml-2"
              value={texto}
              onChange={(e) => setTexto(e.target.value)} style={{ borderRadius: "6px", border: "1px solid #a3d9a5", maxWidth: "300px" }}
            />
          ) : (
            <span
              className="ml-2"
              style={{
                textDecoration: tarea.completada ? "line-through" : "none", color: tarea.completada ? "#7a7a7a" : "#000",
              }}
            >
              {tarea.texto}
            </span>
          )}
        </div>

        <div className="level-right">
          {editando ? (
            <button
              className="button is-small is-success mr-2" style={{ borderRadius: "6px" }}
              onClick={guardarEdicion}
            >
              Guardar
            </button>
          ) : (
            <button
              className="button is-small is-warning mr-2" style={{ borderRadius: "6px" }}
              onClick={() => setEditando(true)}
            >
              Editar
            </button>
          )}

          <button
            className="button is-small is-danger" style={{ borderRadius: "6px" }}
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




