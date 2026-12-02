import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios"
import { useEffect, useState } from "react"



const getTasks = async () => {
    const response = await axios.get(`http://localhost:4000/tasks`);
    console.log(response.data);
    return response.data.rows
}

const createTask = async (newTask: string) => {
    const response = await axios.post(`http://localhost:4000/tasks`, {"title": newTask});
    return response.data;
}

const Tasks = () => {

    const [loadData, setLoadData] = useState(false)
    const [newTask, setNewTask] = useState("");
    const { data: tasks, error, isLoading, refetch, isRefetching } = useQuery({ queryKey: ["tasks"], queryFn: getTasks, retry: 1, enabled: loadData })

    const {mutate, isPending} = useMutation({mutationFn: createTask});

    const handleLoading = () => {
        setLoadData(true);
    }


    return (
        <div className="bg-olive-800 min-h-screen pt-10 px-20">
            <div className="text-olive-100 text-center text-3xl font-medium">
                Tasks
            </div>

            <div className="flex gap-3">
                <button className="border border-olive-700 cursor-pointer text-olive-100 px-2.5 rounded-full"
                    onClick={() => { handleLoading() }}
                >Load</button>

                <button className="border border-olive-700 cursor-pointer text-olive-100 px-2.5 rounded-full"
                    onClick={() => { refetch() }}
                >Reload</button>
            </div>

            <div className="mt-5 flex gap-3">
                <input type="text" value={newTask} onChange={(e) => {setNewTask(e.target.value)}} className="border border-olive-700 text-olive-100" /> 
                <button className="border cursor-pointer bg-olive-100 px-2.5 text-olive-800 font-medium rounded-full"
                    onClick={() => { mutate(newTask) }}
                >Add</button>
            </div>

            {isPending && <div> Adding... </div>}

            <div className="text-olive-400 text-xl w-250 mt-10 flex flex-col gap-3">

                {error && <div> Some error occurred! </div>}

                {isLoading && <div> Loading... </div>}

                {isRefetching && <div> Refetching... </div>}

                {!isLoading && !isRefetching && tasks && tasks.map((task: { title: string }) => (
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