import React, { useState, useEffect, useMemo } from 'react';
import AppBar     from '@mui/material/AppBar';
import Badge      from '@mui/material/Badge';
import Box        from '@mui/material/Box';
import Container  from '@mui/material/Container';
import Toolbar    from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import ChecklistIcon from '@mui/icons-material/Checklist';

import AddTodoForm from './components/AddTodoForm';
import FilterBar   from './components/FilterBar';
import TodoList    from './components/TodoList';

import { fetchTodos, createTodo, updateTodo, deleteTodo } from './api/todos';
import { sortTodos, filterTodos } from './utils/todoUtils';

export default function App() {
  const [todos,          setTodos]          = useState([]);
  const [statusFilter,   setStatusFilter]   = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [error,          setError]          = useState(null);

  useEffect(() => {
    fetchTodos()
      .then(setTodos)
      .catch(() => setError('Could not load tasks. Is the backend running?'));
  }, []);

  const visibleTodos = useMemo(
    () => filterTodos(sortTodos(todos), statusFilter, priorityFilter),
    [todos, statusFilter, priorityFilter],
  );

  const remainingCount = useMemo(
    () => todos.filter((t) => !t.completed).length,
    [todos],
  );

  const handleAdd = async (payload) => {
    try {
      const created = await createTodo(payload);
      setTodos((prev) => [...prev, created]);
      setError(null);
    } catch {
      setError('Failed to add task.');
    }
  };

  const handleToggle = async (todo) => {
    try {
      const updated = await updateTodo(todo.id, { ...todo, completed: !todo.completed });
      setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch {
      setError('Failed to update task.');
    }
  };

  const handleUpdate = async (todo) => {
    try {
      const updated = await updateTodo(todo.id, todo);
      setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      setError(null);
    } catch {
      setError('Failed to save changes.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
      setError(null);
    } catch {
      setError('Failed to delete task.');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default' }}>
      <AppBar
        position="static"
        sx={{
          background:  'linear-gradient(135deg, #1a1a3e, #0d0d2b)',
          borderBottom: '1px solid #bc00ff',
          boxShadow:   '0 2px 16px #bc00ff44',
        }}
      >
        <Toolbar>
          <ChecklistIcon sx={{ mr: 1.5, color: '#ff2d78' }} />
          <Typography
            variant="h6"
            sx={{
              flexGrow:   1,
              fontFamily: '"Orbitron", sans-serif',
              color:      '#ff2d78',
              textShadow: '0 0 8px #ff2d78, 0 0 16px #bc00ff',
            }}
          >
            TODO
          </Typography>
          <Badge
            badgeContent={remainingCount}
            color="primary"
            showZero
            sx={{ '& .MuiBadge-badge': { boxShadow: '0 0 6px #ff2d78' } }}
          >
            <Typography variant="body2" color="text.secondary">
              remaining
            </Typography>
          </Badge>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" sx={{ pt: 4, pb: 8 }}>
        {error && (
          <Typography color="error" variant="body2" sx={{ mb: 2 }}>
            {error}
          </Typography>
        )}

        <AddTodoForm onAdd={handleAdd} />

        <FilterBar
          statusFilter={statusFilter}
          priorityFilter={priorityFilter}
          onStatusChange={setStatusFilter}
          onPriorityChange={setPriorityFilter}
        />

        <TodoList
          todos={visibleTodos}
          onToggle={handleToggle}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      </Container>
    </Box>
  );
}
