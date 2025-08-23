
export default function TodoItem({tarea, toggleComplete}){
    return(
        <div className="flex items-center justify-betewn gap-5 p-3 bd-white shadow-sm rounded">
            <span className={tarea.completed ? 'line-through text-gray-400': 'text-black' }>{tarea.text}</span>
            <input className="form-checkbox h-5 w-5 text-blue-600" type="checkbox" checked={tarea.completed} onChange={() => toggleComplete(tarea.id)}/>
            
        </div>
    )
}