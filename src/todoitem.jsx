import { useState } from "react";

export default function TodoItem({ tarea, toggleComplete, eliminarTarea, editarTarea }) {
  const [modoEdicion, setModoEdicion] = useState(false);
  const [textoEditado, setTextoEditado] = useState(tarea.text);

  const guardarEdicion = () => {
    if (textoEditado.trim()) {
      editarTarea(tarea.id, textoEditado.trim());
      setModoEdicion(false);
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 p-3 bg-white shadow-sm rounded">
      <div className="flex-1">
        {modoEdicion ? (
          <input
            className="border border-gray-300 rounded p-1 w-full"
            value={textoEditado}
            onChange={(e) => setTextoEditado(e.target.value)}
          />
        ) : (
          <span
            className={
              tarea.completed
                ? 'line-through text-gray-400'
                : 'text-black'
            }
          >
            {tarea.text}
          </span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <input
          className="form-checkbox h-5 w-5 text-blue-600"
          type="checkbox"
          checked={tarea.completed}
          onChange={() => toggleComplete(tarea.id)}
        />
        {modoEdicion ? (
          <button
            className="text-green-600 text-sm font-semibold"
            onClick={guardarEdicion}
          >
            Guardar
          </button>
        ) : (
          <button
            className="text-yellow-600 text-sm font-semibold"
            onClick={() => setModoEdicion(true)}
          >
            Editar
          </button>
        )}
        <button
          className="text-red-600 text-sm font-semibold"
          onClick={() => eliminarTarea(tarea.id)}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
