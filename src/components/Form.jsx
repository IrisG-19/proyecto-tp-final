import { useState } from "react";

function Form({ agregarTarea }) {
  const [texto, setTexto] = useState("");
  const [error, setError] = useState("");

  const manejarSubmit = (e) => {
    e.preventDefault();

    if (texto.trim() === "") {
      setError("La tarea no puede estar vacía");
      return;
    }

    agregarTarea(texto);
    setTexto("");
    setError("");
  };

  return (
    <form onSubmit={manejarSubmit} className="mb-4">
      <div className="field has-addons">
        <div className="control is-expanded">
          <input
            className="input"
            type="text"
            placeholder="Nueva tarea"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
          />
        </div>
        <div className="control">
          <button className="button is-primary">Agregar</button>
        </div>
      </div>

      {error && <p className="has-text-danger">{error}</p>}
    </form>
  );
}

export default Form;

