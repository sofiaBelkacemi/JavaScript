
 
  import '../assets/style/task.css';
 
  
  const DoneTask = ({  id,duration, description, priority}) => {
    
    return (
      <div className="task done">
        <div className="task-info">
          <p>{description} ({duration} min) ({priority} )</p>
          
        </div>
  
      </div>
    );
  };
  
  export default DoneTask ;
  