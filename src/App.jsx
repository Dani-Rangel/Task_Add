import { useState } from "react";
import TodoItem from "./todoitem";


export default function App(){
  
  const[tareas, setTareas] = useState([]);

  const[input, setInput] =useState ("");

  const agregarTarea = () =>{
    if (input.trim()){
      setTareas([...tareas ,{ id:Date.now(), text: input.trim(), completed: false }]);
  }
  setInput('');
} 
const toggleComplete = (id) => {
  setTareas( 
    tareas.map((tarea) =>
      tarea.id === id ? {...tarea, completed: !tarea.completed}: tarea
      )
    );

}

console.log(tareas)
  return(

    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-2x1 font-bold text-center"> Todo list App</h1>
      <div className="flex  items-center  gap-2 mb-4 h-20 ">
        <input value={input} className="border border-gray-300 p-2 rounded h-10 w-100 font-bold font-mono
        " type="Text" placeholder="Agregar nueva tarea " onChange={(e)=> setInput(e.target.value) }/>
      <button className="bg-blue-500 text-white px-4 py-2 rounded text-lg antialiased"
       onClick={agregarTarea}>Agregar
       </button>
      </div>
      <div className="space-y-3">
        {tareas.map((tarea) =>(
          <TodoItem key={tarea.id} tarea={tarea} toggleComplete={toggleComplete} />
        ))}
      </div>
    </div>
    
  )
}