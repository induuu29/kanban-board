import React, { useState } from "react";

export default function CreateTask(){
const[title, setTitle] = useState(" ");
const[description, setdescription] = useState(" ");
const[priority, setpriority] = useState("Medium");

    function handleAdd() {
        if(!title.trim()){
            setError("title required");
            return;
        }

        const newTask = {
            id:Date.now(),
            title,
            description,
            priority,
            createdAt : new Date().toLocaleString(),
        };
        
        setTasks([...tasks, newTask]);
        setTitle("");
        setdescription("");
        setpriority("");
        setError("");
    }

    return (
        
    )
}
