import React from 'react';
import './TaskList.css';

// Helper to get today's date in YYYY-MM-DD format
const getTodayDateString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const TaskList = ({ tasks, onCompleteTask }) => {
  const today = getTodayDateString();

  return (
    <div className="task-list-container">
      <h3 className="task-list-element">今日任务:</h3>
      {Array.isArray(tasks) && tasks.length > 0 ? (
        tasks.map((task) => {
          // Find the instance for today
          const instance = task.instances.find(inst => inst.date === today);

          // If no instance for today, don't render anything for this task
          if (!instance) {
            return null;
          }

          return (
            <div key={task.id} className="task-list-element">
              <h4>{task.name}</h4>
              <p>{instance.progress} / {task.total_amount} {task.unit}</p>
              <button 
                onClick={() => onCompleteTask(task.id, instance.date)}
                disabled={instance.is_complete}
              >
                {instance.is_complete ? '已完成' : '完成'}
              </button>
            </div>
          );
        })
      ) : (
        <p>没有可用的任务</p>
      )}
    </div>
  );
};

export default TaskList;