import React, { useState, useEffect } from 'react';
import TaskList from '../modules/TaskList';
import Profile from '../modules/Profile';
import './Home.css';

const Home = () => {
  const [profile, setProfile] = useState(null);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    Promise.all([
      fetch('http://localhost:3000/api/profile'),
      fetch('http://localhost:3000/api/tasks')
    ])
    .then(([profileResponse, tasksResponse]) => 
      Promise.all([profileResponse.json(), tasksResponse.json()])
    )
    .then(([profileData, tasksData]) => {
      setProfile(profileData);
      setTasks(tasksData);
    })
    .catch(error => {
      console.error('Error fetching data:', error);
    });
  }, []);

  const handleCompleteTask = (taskId, instanceDate) => {
    fetch('http://localhost:3000/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ taskId, instanceDate }),
    })
    .then(response => {
      if (response.ok) {
        return response.json();
      }
      // If the response is not OK, throw an error to be caught by the .catch block
      throw new Error('Failed to complete task');
    })
    .then(updatedProfile => {
      setProfile(updatedProfile);
      // Optionally, update the task state as well to reflect completion
      setTasks(prevTasks => prevTasks.map(task => {
        if (task.id === taskId) {
          const newInstances = task.instances.map(instance => {
            if (instance.date === instanceDate) {
              return { ...instance, is_complete: true };
            }
            return instance;
          });
          return { ...task, instances: newInstances };
        }
        return task;
      }));
    })
    .catch(error => {
      console.error('Error completing task:', error);
    });
  };

  return (
    <div className="Home-container">
      <div className="Home-element">
        {profile && <Profile profile={profile} />}
      </div>
      <div className="Home-element">
        <TaskList tasks={tasks} onCompleteTask={handleCompleteTask} />
      </div>
    </div>
  );
};

export default Home;