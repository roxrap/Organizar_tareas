export const generateUniqueId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const sortTasksByPriorityAndDate = (tasks) => {
  const priorityOrder = { high: 3, medium: 2, low: 1 };
  return [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) {
      return a.completed - b.completed;
    }
    if (priorityOrder[b.priority] !== priorityOrder[a.priority]) {
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    }
    return new Date(a.dueDate) - new Date(b.dueDate);
  });
};

export const filterTasksByMemberAndStatus = (tasks, member, status) => {
  let filtered = tasks;
  if (member !== 'all') {
    filtered = filtered.filter(task => task.assignedTo === member);
  }
  if (status === 'active') {
    filtered = filtered.filter(task => !task.completed);
  } else if (status === 'completed') {
    filtered = filtered.filter(task => task.completed);
  }
  return filtered;
};