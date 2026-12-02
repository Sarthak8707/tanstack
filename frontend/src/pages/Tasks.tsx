import { useQuery } from "@tanstack/react-query";
import axios from "axios"
import { useEffect, useState } from "react"



const getTasks = async () => {
            const response = await axios(`http://localhost:4000/tasks`);
            console.log(response.data);
            return response.data.rows
        } 

const Tasks = () => {
    
    const {data: tasks, error, isLoading} = useQuery({queryKey: ["tasks"], queryFn: getTasks})

    const handleClick = () => {
        
    }


  return (
    <div className="bg-olive-800 min-h-screen pt-10 px-20">
        <div className="text-olive-100 text-center text-3xl font-medium">
            Tasks 
        </div>
        <button className="border cursor-pointer text-olive-100 px-2.5 rounded-full"  
        onClick={() => {handleClick()}} 
        >Reload</button>

        <div className="text-olive-400 text-xl w-250 mt-10 flex flex-col gap-3">
            {isLoading && <div> Loading... </div>}

            {!isLoading && tasks && tasks.map((task: {title: string}) => (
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