import '../assets/style/addtask.css';
import React, { useState } from "react";

const AddTask = ({ handleAddTask, cptTask }) => {
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
    
  const handleClick = () => {
    if (!description || !duration) return;

    const newTask = {
      id: `T${cptTask + 1}`,
      description,
      duration: parseInt(duration),
      priority: 0 
    };
    handleAddTask(newTask);

    setDescription("");
    setDuration("");
  };



    return (
        <div className='addTask'>
            <input 
            type ='text' 
            placeholder="description" 
            value={description}
            onChange={(e) => setDescription(e.target.value)} />

            <input 
            type='number' 
            min='0'
            value={duration}
            onChange={(e) => setDuration(e.target.value)} />
            <p>mn</p>
            <button onClick={handleClick}>add</button>
        </div>
      );
  }
  export default AddTask;