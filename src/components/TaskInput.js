import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, CalendarDays } from 'lucide-react';
import { familyMembers } from '../mock/familyTasks';

const TaskInput = ({ onAddTask = () => {} }) => {
  const [taskText, setTaskText] = useState('');
  const [assignedTo, setAssignedTo] = useState('Mamá');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskText.trim()) {
      onAddTask({
        text: taskText.trim(),
        assignedTo,
        priority,
        dueDate,
        completed: false
      });
      setTaskText('');
      setAssignedTo('Mamá');
      setPriority('medium');
      setDueDate('');
      setIsExpanded(false);
    }
  };

  const priorityOptions = [
    { value: 'high', label: 'Alta', color: 'from-red-500 to-pink-500' },
    { value: 'medium', label: 'Media', color: 'from-amber-500 to-orange-500' },
    { value: 'low', label: 'Baja', color: 'from-green-500 to-emerald-500' }
  ];

  return (
    <motion.div
      className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-6 mb-8 shadow-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-3">
          <motion.div
            className="flex-1"
            layout
            transition={{ duration: 0.3 }}
          >
            <input
              type="text"
              value={taskText}
              onChange={(e) => setTaskText(e.target.value)}
              onFocus={() => setIsExpanded(true)}
              placeholder="¿Qué tarea hay que hacer?"
              className="w-full px-6 py-4 bg-gray-50/80 border border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 text-gray-900 placeholder-gray-500 font-medium"
            />
          </motion.div>

          <motion.button
            type="submit"
            disabled={!taskText.trim()}
            className={`px-6 py-4 rounded-2xl font-semibold transition-all duration-300 flex items-center gap-2 ${
              taskText.trim()
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg hover:shadow-xl hover:scale-105'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
            whileHover={taskText.trim() ? { scale: 1.05 } : {}}
            whileTap={taskText.trim() ? { scale: 0.95 } : {}}
          >
            <Plus className="w-5 h-5" />
            <span className="hidden sm:block">Agregar Tarea</span>
          </motion.button>
        </div>

        <motion.div
          initial={false}
          animate={{
            height: isExpanded ? 'auto' : 0,
            opacity: isExpanded ? 1 : 0
          }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <div className="pt-4 border-t border-gray-200/50 space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <span className="text-gray-600 font-medium whitespace-nowrap">Asignar a:</span>
              <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
                {familyMembers.map((member) => (
                  <motion.button
                    key={member}
                    type="button"
                    onClick={() => setAssignedTo(member)}
                    className={`px-4 py-2 rounded-xl font-medium text-sm transition-all duration-300 flex-1 sm:flex-none whitespace-nowrap ${
                      assignedTo === member
                        ? 'bg-blue-500 text-white shadow-md'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {member}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <span className="text-gray-600 font-medium whitespace-nowrap">Prioridad:</span>
              <div className="flex gap-2 w-full sm:w-auto">
                {priorityOptions.map((option) => (
                  <motion.button
                    key={option.value}
                    type="button"
                    onClick={() => setPriority(option.value)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all duration-300 flex-1 sm:flex-none ${
                      priority === option.value
                        ? `bg-gradient-to-r ${option.color} text-white shadow-md`
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {option.label}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <span className="text-gray-600 font-medium whitespace-nowrap">Fecha Límite:</span>
              <div className="relative w-full sm:w-auto">
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-50/80 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 text-gray-900 font-medium"
                />
                <CalendarDays className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
              </div>
            </div>
          </div>
        </motion.div>
      </form>
    </motion.div>
  );
};

export default TaskInput;