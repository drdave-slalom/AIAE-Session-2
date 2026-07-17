export const PRIORITY_ORDER = { High: 1, Medium: 2, Low: 3 };

export const PRIORITY_COLORS = {
  High:   '#ff2d78',
  Medium: '#bc00ff',
  Low:    '#00f5ff',
};

export const PRIORITIES = ['High', 'Medium', 'Low'];

export const STATUS_FILTERS = ['All', 'Active', 'Completed'];

export const isOverdue = (todo) => {
  if (!todo.due_date || todo.completed) return false;
  return new Date(todo.due_date) < new Date(new Date().toISOString().slice(0, 10));
};

export const sortTodos = (todos) =>
  [...todos].sort((a, b) => {
    // Incomplete first
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    // High → Medium → Low
    const pa = PRIORITY_ORDER[a.priority] ?? 99;
    const pb = PRIORITY_ORDER[b.priority] ?? 99;
    if (pa !== pb) return pa - pb;
    // Soonest due date first; no due date last
    if (!a.due_date && !b.due_date) return 0;
    if (!a.due_date) return 1;
    if (!b.due_date) return -1;
    return a.due_date.localeCompare(b.due_date);
  });

export const filterTodos = (todos, statusFilter, priorityFilter) =>
  todos.filter((todo) => {
    const matchesStatus =
      statusFilter === 'All' ||
      (statusFilter === 'Active'    && !todo.completed) ||
      (statusFilter === 'Completed' && todo.completed);
    const matchesPriority =
      priorityFilter === 'All' || todo.priority === priorityFilter;
    return matchesStatus && matchesPriority;
  });
