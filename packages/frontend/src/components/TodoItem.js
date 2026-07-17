import React, { useState } from 'react';
import Box           from '@mui/material/Box';
import Card          from '@mui/material/Card';
import CardContent   from '@mui/material/CardContent';
import Checkbox      from '@mui/material/Checkbox';
import Chip          from '@mui/material/Chip';
import ConfirmDialog from './ConfirmDialog';
import EditTodoDialog from './EditTodoDialog';
import IconButton    from '@mui/material/IconButton';
import Stack         from '@mui/material/Stack';
import Tooltip       from '@mui/material/Tooltip';
import Typography    from '@mui/material/Typography';
import DeleteIcon    from '@mui/icons-material/Delete';
import EditIcon      from '@mui/icons-material/Edit';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

import { PRIORITY_COLORS, isOverdue } from '../utils/todoUtils';

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [editOpen,   setEditOpen]   = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const overdue       = isOverdue(todo);
  const priorityColor = PRIORITY_COLORS[todo.priority] ?? '#c0b3e8';

  const handleSave = (updated) => {
    onUpdate(updated);
    setEditOpen(false);
  };

  return (
    <>
      <Card
        sx={{
          borderLeft:  `4px solid ${priorityColor}`,
          opacity:     todo.completed ? 0.55 : 1,
          transition:  'opacity 0.2s',
        }}
      >
        <CardContent sx={{ py: '10px !important' }}>
          <Stack direction="row" alignItems="flex-start" spacing={1}>
            <Checkbox
              checked={todo.completed}
              onChange={() => onToggle(todo)}
              size="small"
              sx={{ mt: '-2px' }}
            />

            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
              <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap">
                <Typography
                  variant="body1"
                  sx={{
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    color:          todo.completed ? 'text.secondary' : 'text.primary',
                    wordBreak:      'break-word',
                  }}
                >
                  {todo.title}
                </Typography>

                {overdue && (
                  <Tooltip title="Overdue">
                    <WarningAmberIcon sx={{ color: '#ff4444', fontSize: 16 }} />
                  </Tooltip>
                )}

                <Chip
                  label={todo.priority}
                  size="small"
                  sx={{
                    backgroundColor: `${priorityColor}22`,
                    color:           priorityColor,
                    borderColor:     priorityColor,
                    border:          '1px solid',
                    fontSize:        '0.7rem',
                    height:          20,
                  }}
                />

                {todo.due_date && (
                  <Typography variant="caption" color={overdue ? 'error' : 'text.secondary'}>
                    Due {todo.due_date}
                  </Typography>
                )}
              </Stack>

              {todo.description && (
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.25 }}>
                  {todo.description}
                </Typography>
              )}
            </Box>

            <Stack direction="row" spacing={0.5} sx={{ flexShrink: 0 }}>
              <Tooltip title="Edit">
                <IconButton size="small" onClick={() => setEditOpen(true)} aria-label="edit">
                  <EditIcon fontSize="small" sx={{ color: '#bc00ff' }} />
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete">
                <IconButton size="small" onClick={() => setDeleteOpen(true)} aria-label="delete">
                  <DeleteIcon fontSize="small" sx={{ color: '#ff2d78' }} />
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      {editOpen && (
        <EditTodoDialog
          todo={todo}
          open={editOpen}
          onClose={() => setEditOpen(false)}
          onSave={handleSave}
        />
      )}

      <ConfirmDialog
        open={deleteOpen}
        title="Delete task?"
        message={`"${todo.title}" will be permanently deleted.`}
        onConfirm={() => { onDelete(todo.id); setDeleteOpen(false); }}
        onCancel={() => setDeleteOpen(false)}
      />
    </>
  );
}
