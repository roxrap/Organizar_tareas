import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import { defaultFamilyTasks } from './mock/familyTasks';
import { generateUniqueId, sortTasksByPriorityAndDate, filterTasksByMemberAndStatus } from './utils/helpers';

const App = () => {
  const [tasks, setTasks] = useState(defaultFamilyTasks);
  const [filterMember, setFilterMember] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all'); // 'all', 'active', 'completed'

  const handleAddTask = (newTaskData) => {
    const newTask = {
      id: generateUniqueId(),
      text: newTaskData.text,
      assignedTo: newTaskData.assignedTo,
      completed: false,
      priority: newTaskData.priority,
      dueDate: newTaskData.dueDate,
      createdAt: new Date()
    };
    setTasks(prevTasks => [newTask, ...prevTasks]);
  };

  const handleToggleTask = (taskId) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (taskId) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  };

  const handleFilterMemberChange = (newMember) => {
    setFilterMember(newMember);
  };

  const sortedTasks = sortTasksByPriorityAndDate(tasks);
  const filteredTasks = filterTasksByMemberAndStatus(sortedTasks, filterMember, filterStatus);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Header
            tasks={tasks}
            filterMember={filterMember}
            onFilterMemberChange={handleFilterMemberChange}
          />

          <TaskInput onAddTask={handleAddTask} />

          <TaskList
            tasks={filteredTasks}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            filterStatus={filterStatus}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default App;