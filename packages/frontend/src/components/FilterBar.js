import React from 'react';
import Box       from '@mui/material/Box';
import Chip      from '@mui/material/Chip';
import Stack     from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { STATUS_FILTERS, PRIORITIES, PRIORITY_COLORS } from '../utils/todoUtils';

export default function FilterBar({ statusFilter, priorityFilter, onStatusChange, onPriorityChange }) {
  return (
    <Box sx={{ mb: 2 }}>
      <Stack direction="row" spacing={1} flexWrap="wrap" alignItems="center" sx={{ mb: 1 }}>
        <Typography variant="caption" color="text.secondary" sx={{ mr: 0.5 }}>
          Status:
        </Typography>
        {STATUS_FILTERS.map((s) => (
          <Chip
            key={s}
            label={s}
            size="small"
            clickable
            onClick={() => onStatusChange(s)}
            variant={statusFilter === s ? 'filled' : 'outlined'}
            color={statusFilter === s ? 'primary' : 'default'}
            sx={statusFilter === s ? { boxShadow: '0 0 8px #ff2d78' } : {}}
          />
        ))}
      </Stack>

      <Stack direction="row" spacing={1} flexWrap="wrap" alignItems="center">
        <Typography variant="caption" color="text.secondary" sx={{ mr: 0.5 }}>
          Priority:
        </Typography>
        {['All', ...PRIORITIES].map((p) => {
          const color   = PRIORITY_COLORS[p];
          const active  = priorityFilter === p;
          return (
            <Chip
              key={p}
              label={p}
              size="small"
              clickable
              onClick={() => onPriorityChange(p)}
              variant={active ? 'filled' : 'outlined'}
              sx={{
                borderColor:     color ?? undefined,
                color:           active ? '#0d0d2b' : (color ?? 'text.secondary'),
                backgroundColor: active ? (color ?? '#ff2d78') : 'transparent',
                boxShadow:       active ? `0 0 8px ${color ?? '#ff2d78'}` : 'none',
              }}
            />
          );
        })}
      </Stack>
    </Box>
  );
}
