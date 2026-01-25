
import React from 'react';
import PriorityLevel from './priorityLevel.component.jsx';
import '../assets/style/priorityScale.css';

const PriorityScale = ({ currentPriority, onChangePriority }) => {
  return (
    <div className="priority-scale">
      {[1, 2, 3, 4, 5, 6].map((level) => (
        <PriorityLevel
          key={level}
          level={level}
          currentPriority={currentPriority}
          onChangePriority={onChangePriority}
        />
      ))}
      {/* Optionnel : afficher la priorité actuelle */}
      <div className="current-priority">({currentPriority})</div>
    </div>
  );
};

export default PriorityScale;