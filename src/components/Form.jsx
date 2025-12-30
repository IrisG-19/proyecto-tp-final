import { useState } from "react";
import '@fortawesome/fontawesome-free/css/all.min.css'; 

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
    <form className="box" onSubmit={manejarSubmit}>
      <div className="field has-addons">
        <div className="control is-expanded">
           <input
            className="input is-medium" type="text" placeholder="Escribe una tarea" value={texto} onChange={(e) => setTexto(e.target.value)} />
              </div>
              <div className="control">
              <button className="button is-primary is-medium"><i className="fas fa-plus"></i> Agregar</button>
            </div>
          </div>

          {error && <p className="help is-danger mt-2">{error}</p>}
    </form>
  );
}
export default Form;
         

