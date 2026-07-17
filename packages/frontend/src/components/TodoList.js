import React from 'react';
import Box       from '@mui/material/Box';
import Stack     from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TodoItem   from './TodoItem';

export default function TodoList({ todos, onToggle, onUpdate, onDelete }) {
  if (todos.length === 0) {
    return (
      <Box
        sx={{
          textAlign:  'center',
          py:         8,
          color:      'text.secondary',
          border:     '1px dashed #bc00ff44',
          borderRadius: 2,
        }}
      >
        <Typography variant="h6" sx={{ mb: 1, color: '#bc00ff' }}>
          No tasks here
        </Typography>
        <Typography variant="body2">
          Add a task above or adjust your filters.
        </Typography>
      </Box>
    );
  }

  return (
    <Stack spacing={1.5}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </Stack>
  );
}
