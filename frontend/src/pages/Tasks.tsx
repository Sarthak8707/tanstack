import axios from "axios"
import { useEffect, useState } from "react"

const Tasks = () => {
    const [tasks, setTasks] = useState<{title: string}[]>([])
    const [loading, setLoading] = useState(true);
    const [reload, setReload] = useState(false);
    useEffect(() => {

        const getTasks = async () => {
            const response = await axios(`http://localhost:4000/tasks`);
            setTasks(response.data.rows);
            setLoading(false)
            console.log("tasks", response.data);
        }
        getTasks();
    }, [reload])

    const handleClick = () => {
        console.log("cbjk")
        setReload(!reload)
        setLoading(true)
        console.log(reload)
    }


  return (
    <div className="bg-olive-800 min-h-screen pt-10 px-20">
        <div className="text-olive-100 text-center text-2xl font-medium">
            Tasks 
        </div>
        <button className="border cursor-pointer text-olive-100 px-2 rounded-md"  
        onClick={() => {handleClick()}} disabled={loading}
        >Reload</button>

        <div className="text-olive-400 text-xl w-250 mt-10 flex flex-col gap-3">
            {loading && <div> Loading... </div>}

            {!loading && tasks && tasks.map((task) => (
                <>
                <div>
                    {task.title}
                </div>
                </>
            ))}
        </div>
    </div>
  )
}

export default Tasks