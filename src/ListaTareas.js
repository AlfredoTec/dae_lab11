import React from 'react';
import { List, Typography, Box } from '@mui/material';
import Tarea from './Tarea';

function ListaTareas({ tareas, onEliminarTarea, onEditarTarea, onToggleCompletada }) {
  if (tareas.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="h6" color="text.secondary">
          No hay tareas {tareas.length === 0 ? '' : 'que mostrar con el filtro actual'}
        </Typography>
      </Box>
    );
  }

  return (
    <List sx={{ width: '100%' }}>
      {tareas.map(tarea => (
        <Tarea
          key={tarea.id}
          tarea={tarea}
          onEliminarTarea={onEliminarTarea}
          onEditarTarea={onEditarTarea}
          onToggleCompletada={onToggleCompletada}
        />
      ))}
    </List>
  );
}

export default ListaTareas;