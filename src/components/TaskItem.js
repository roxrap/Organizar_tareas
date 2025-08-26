import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, User, Calendar, AlertTriangle, Minus, Circle } from 'lucide-react';

const TaskItem = ({
  task = { id: '', text: '', completed: false, priority: 'medium', assignedTo: '', dueDate: '' },
  onToggle = () => {},
  onDelete = () => {},
  index = 0
}) => {
  const priorityConfig = {
    high: {
      icon: AlertTriangle,
      color: 'from-red-500 to-pink-500',
      bg: 'from-red-50 to-pink-50',
      border: 'border-red-200',
      text: 'text-red-600'
    },
    medium: {
      icon: Minus,
      color: 'from-amber-500 to-orange-500',
      bg: 'from-amber-50 to-orange-50',
      border: 'border-amber-200',
      text: 'text-amber-600'
    },
    low: {
      icon: Circle,
      color: 'from-green-500 to-emerald-500',
      bg: 'from-green-50 to-emerald-50',
      border: 'border-green-200',
      text: 'text-green-600'
    }
  };

  const config = priorityConfig[task.priority] || priorityConfig.medium;
  const PriorityIcon = config.icon;

  const formatDate = (dateString) => {
    if (!dateString) return 'Sin fecha';
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        layout: { duration: 0.3 }
      }}
      className={`group bg-white/90 backdrop-blur-sm border-2 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 ${
        task.completed
          ? 'border-gray-200 bg-gray-50/80'
          : `${config.border} bg-gradient-to-r ${config.bg}`
      }`}
    >
      <div className="flex items-center gap-4">
        <motion.button
          onClick={() => onToggle(task.id)}
          className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
            task.completed
              ? 'bg-green-500 border-green-500 text-white'
              : `border-gray-300 hover:border-blue-500 hover:bg-blue-50`
          }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {task.completed && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.2 }}
            >
              <Check className="w-5 h-5" />
            </motion.div>
          )}
        </motion.button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1">
            <motion.div
              className={`p-1.5 rounded-lg bg-gradient-to-r ${config.color}`}
              whileHover={{ scale: 1.1 }}
            >
              <PriorityIcon className="w-3 h-3 text-white" />
            </motion.div>
            <span className={`text-xs font-semibold uppercase tracking-wider ${config.text}`}>
              {task.priority}
            </span>
            <div className="flex items-center gap-1 text-gray-500 text-xs font-medium">
              <User size={14} />
              <span>{task.assignedTo}</span>
            </div>
            {task.dueDate && (
              <div className="flex items-center gap-1 text-gray-500 text-xs font-medium">
                <Calendar size={14} />
                <span>{formatDate(task.dueDate)}</span>
              </div>
            )}
          </div>

          <p className={`text-gray-900 font-medium leading-relaxed transition-all duration-300 ${
            task.completed
              ? 'line-through text-gray-500'
              : ''
          }`}>
            {task.text}
          </p>
        </div>

        <motion.button
          onClick={() => onDelete(task.id)}
          className="flex-shrink-0 w-8 h-8 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-red-500 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-100 hover:border-red-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <X className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default TaskItem;