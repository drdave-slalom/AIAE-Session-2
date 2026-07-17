import React, { useState } from 'react';
import Box          from '@mui/material/Box';
import Button       from '@mui/material/Button';
import Dialog       from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle  from '@mui/material/DialogTitle';
import MenuItem     from '@mui/material/MenuItem';
import Stack        from '@mui/material/Stack';
import TextField    from '@mui/material/TextField';

import { PRIORITIES } from '../utils/todoUtils';

export default function EditTodoDialog({ todo, open, onClose, onSave }) {
  const [form, setForm] = useState({
    title:       todo.title,
    description: todo.description || '',
    priority:    todo.priority,
    due_date:    todo.due_date || '',
  });
  const [error, setError] = useState('');

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (field === 'title') setError('');
  };

  const handleSave = () => {
    if (!form.title.trim()) {
      setError('Title is required');
      return;
    }
    onSave({
      ...todo,
      title:       form.title.trim(),
      description: form.description || null,
      priority:    form.priority,
      due_date:    form.due_date || null,
    });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          backgroundColor: 'background.paper',
          border:          '1px solid #bc00ff',
          boxShadow:       '0 0 24px #bc00ff66',
        },
      }}
    >
      <DialogTitle sx={{ fontFamily: '"Orbitron", sans-serif', color: '#ff2d78' }}>
        Edit Task
      </DialogTitle>

      <DialogContent>
        <Box component="form" sx={{ mt: 1 }}>
          <Stack spacing={2}>
            <TextField
              label="Title"
              value={form.title}
              onChange={handleChange('title')}
              error={!!error}
              helperText={error}
              fullWidth
              size="small"
              autoFocus
            />
            <TextField
              label="Description"
              value={form.description}
              onChange={handleChange('description')}
              fullWidth
              size="small"
              multiline
              rows={2}
            />
            <Stack direction="row" spacing={2}>
              <TextField
                select
                label="Priority"
                value={form.priority}
                onChange={handleChange('priority')}
                size="small"
                sx={{ minWidth: 130 }}
              >
                {PRIORITIES.map((p) => (
                  <MenuItem key={p} value={p}>{p}</MenuItem>
                ))}
              </TextField>
              <TextField
                label="Due date"
                type="date"
                value={form.due_date}
                onChange={handleChange('due_date')}
                size="small"
                InputLabelProps={{ shrink: true }}
              />
            </Stack>
          </Stack>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} color="secondary" variant="outlined">
          Cancel
        </Button>
        <Button onClick={handleSave} variant="contained" color="primary">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}
