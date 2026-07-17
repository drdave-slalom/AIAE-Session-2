import React, { useState } from 'react';
import Box        from '@mui/material/Box';
import Button     from '@mui/material/Button';
import MenuItem   from '@mui/material/MenuItem';
import Stack      from '@mui/material/Stack';
import TextField  from '@mui/material/TextField';
import AddIcon    from '@mui/icons-material/Add';

import { PRIORITIES } from '../utils/todoUtils';

const EMPTY = { title: '', description: '', priority: 'Medium', due_date: '' };

export default function AddTodoForm({ onAdd }) {
  const [form,    setForm]    = useState(EMPTY);
  const [expanded, setExpanded] = useState(false);
  const [error,   setError]   = useState('');

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (field === 'title') setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Title is required');
      return;
    }
    await onAdd({
      title:       form.title.trim(),
      description: form.description || null,
      priority:    form.priority,
      due_date:    form.due_date || null,
    });
    setForm(EMPTY);
    setExpanded(false);
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        backgroundColor: 'background.paper',
        borderRadius:    2,
        p:               3,
        mb:              3,
        border:          '1px solid #bc00ff',
        boxShadow:       '0 0 12px #bc00ff44',
      }}
    >
      <Stack spacing={2}>
        <TextField
          label="New task…"
          value={form.title}
          onChange={handleChange('title')}
          error={!!error}
          helperText={error}
          onFocus={() => setExpanded(true)}
          fullWidth
          size="small"
          autoComplete="off"
        />

        {expanded && (
          <>
            <TextField
              label="Description (optional)"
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
          </>
        )}

        <Button
          type="submit"
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          sx={{ alignSelf: 'flex-start' }}
        >
          Add Task
        </Button>
      </Stack>
    </Box>
  );
}
