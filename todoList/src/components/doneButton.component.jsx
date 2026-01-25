// src/components/DoneButton.jsx
import React from 'react';
import '../assets/style/doneButton.css';

const DoneButton = ({ taskId, handleMarkDone }) => {
  return (
    <button className='doneButton' onClick={() => handleMarkDone(taskId)}>d</button>
  );
};

export default DoneButton;
