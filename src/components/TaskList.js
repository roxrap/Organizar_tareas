import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ListTodo, Smile, Check } from 'lucide-react';
import TaskItem from './TaskItem';

const TaskList = ({
  tasks = [],
  onToggleTask = () => {},
  onDeleteTask = () => {},
  filterStatus = 'all'
}) => {
  const activeTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  const renderTasks = (taskList, title, icon, color) => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="flex items-center gap-3 mb-4"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        {React.createElement(icon, { className: `w-5 h-5 ${color}` })}
        <h2 className="text-lg font-bold text-gray-800">
          {title} ({taskList.length})
        </h2>
      </motion.div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {taskList.map((task, index) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggleTask}
              onDelete={onDeleteTask}
              index={index}
            />
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );

  if (tasks.length === 0) {
    return (
      <motion.div
        className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-12 text-center shadow-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
        >
          <Smile className="w-12 h-12 text-blue-500" />
        </motion.div>

        <motion.h3
          className="text-2xl font-bold text-gray-800 mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          ¡Todo en orden!
        </motion.h3>

        <motion.p
          className="text-gray-500 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          No hay tareas para mostrar. ¡Añade una nueva tarea para mantener la casa impecable!
        </motion.p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {(filterStatus === 'all' || filterStatus === 'active') && activeTasks.length > 0 && (
        renderTasks(activeTasks, 'Tareas Pendientes', ListTodo, 'text-blue-500')
      )}

      {(filterStatus === 'all' || filterStatus === 'completed') && completedTasks.length > 0 && (
        renderTasks(completedTasks, 'Tareas Completadas', Check, 'text-green-500')
      )}
    </div>
  );
};

export default TaskList;