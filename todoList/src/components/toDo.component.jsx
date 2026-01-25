import React from "react";
import { useState} from 'react';
import '../assets/style/tasklist.css';
import Task from "./task.component.jsx";


const ToDo = ({ tasks,handleMarkDone,handlePriorityChange }) => {
    
    const[searchTerm,setSearchTerm] =useState("");
   
   
      const tasksFiltered =[...tasks].filter(task => (task.description.toLowerCase().includes(searchTerm.toLowerCase()) )).sort((a, b) => b.priority - a.priority);;
     

      const tasklist = tasksFiltered.map(elt => <Task {...elt} key={elt.id} handleMarkDone={handleMarkDone} handlePriorityChange={handlePriorityChange} />);
      const nb = tasklist.length;
      const d = tasksFiltered.reduce((prev, current) => prev + current.duration, 0);
      


    return (
      <div className="tasklist">
        <h3>Tâches en cours</h3>
        <input id="filtre" type='text' placeholder="filtre" value={searchTerm} 
        onChange={(e) => setSearchTerm(e.target.value)} 
       />
        <p>Il y a {nb} tâche{nb > 1 ? 's' : ''} en cours pour une durée de {d} min</p>
       {tasklist}
      </div>
    );
  };
  export default ToDo;