/*import React from 'react';
import '../assets/style/priorityLevel.css';

const PriorityLevel = ({ level, currentPriority, priorityChange }) => {
  const isSelected = currentPriority >= level;  

  return (
    <div
    className={`level ${isSelected ? 'on' : 'off'}`}
    onClick={() => priorityChange(level)}
      
    >
      
    </div>
  );
};

export default PriorityLevel;
*/
import React from 'react';
import '../assets/style/priorityLevel.css';

const PriorityLevel = ({ level, currentPriority, onChangePriority }) => {
  const isSelected = currentPriority >= level;

  return (
    <div
      className={`level ${isSelected ? 'on' : 'off'}`}
      onClick={() => onChangePriority(level)} // Passe la valeur directe
    >
      
    </div>
  );
};

export default PriorityLevel;