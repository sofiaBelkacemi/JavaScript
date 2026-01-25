
 import React, { useState, useEffect } from 'react';
import '../assets/style/task.css';
import DoneButton from './doneButton.component.jsx';
import PriorityScale from './priorityScale.component.jsx';

const Task = ({ id, duration, description, priority, handleMarkDone ,handlePriorityChange}) => {
  const [currentPriority, setCurrentPriority] = useState(priority);

  useEffect(() => {
    setCurrentPriority(priority);
  }, [priority]);

  const priorityChange = (newPriority) => {
    setCurrentPriority(newPriority);
    handlePriorityChange(id, newPriority);
    
  };

  return (
    <div className="task">
      <div className="info">
        <p>{description} ({duration} min)</p>
      </div>

      <div className="task-priority">
        <PriorityScale
          currentPriority={currentPriority}
          onChangePriority={priorityChange}
          
        />
        
        <DoneButton taskId={id} handleMarkDone={handleMarkDone} />

      </div>

    </div>
  );
};

export default Task;
