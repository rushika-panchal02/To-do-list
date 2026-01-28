import { useState } from "react"

function ToDOInput({addTask}){

    const [task, setTask] = useState("")

    function handleClick(){
        addTask(task);
        setTask("");
    }

    return(
        <div className="todo-input">
            <input type="text" placeholder="Add Task" value={task} onChange={(e) => setTask(e.target.value)} 
            onKeyDown={(e)=> {
                if(e.key === "Enter" && task.trim()){
                    handleClick()
                }}
            }
            ></input>
            <button type="submit" onClick={handleClick} disabled={!task.trim()}>Add</button>
            
        </div>
    )
}

export default ToDOInput
