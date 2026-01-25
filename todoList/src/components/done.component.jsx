import React, { useState } from 'react';
import '../assets/style/tasklist.css';

import DoneTask from './doneTask.component.jsx';
const Done = ({doneList} ) => {
  const [showDone, setShowDone] = useState(false);

  const doneTasksList = doneList.map(elt => <DoneTask {...elt} key={elt.id}   />);

  const doneVisibility = () => {
    setShowDone((prev) => !prev);
    
   
  };

  
  
  return (
    <div className="tasklist" 
    ><h3> Tâches faite
    <button onClick={doneVisibility}>
  {showDone ? '-' :`+${doneList.length}` }
  </button>
  </h3> 

  <div style={{ display: showDone ? 'block' : 'none' }}>
        {doneList.length > 0 ? (
          doneTasksList
        ) : (
          <p>Aucune tâche terminée.</p>
        )}
      </div>
    </div>
  );
};
export default Done;
