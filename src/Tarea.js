import React, { useState } from 'react';
import {
  ListItem,
  ListItemIcon,
  ListItemText,
  Checkbox,
  TextField,
  IconButton,
  Box,
  Typography,
  Chip
} from '@mui/material';
import {
  Delete as DeleteIcon,
  Edit as EditIcon,
  Save as SaveIcon,
  Cancel as CancelIcon
} from '@mui/icons-material';

function Tarea({ tarea, onEliminarTarea, onEditarTarea, onToggleCompletada }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(tarea.texto);

  const handleEditClick = () => {
    setIsEditing(true);
    setEditedText(tarea.texto);
  };

  const handleSaveClick = () => {
    onEditarTarea(tarea.id, editedText);
    setIsEditing(false);
  };

  const handleCancelClick = () => {
    setIsEditing(false);
    setEditedText(tarea.texto);
  };

  const formatFecha = (fechaISO) => {
    return new Date(fechaISO).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <ListItem
      sx={{
        border: 1,
        borderColor: 'grey.300',
        borderRadius: 1,
        mb: 1,
        bgcolor: tarea.completada ? 'action.hover' : 'background.paper',
        opacity: tarea.completada ? 0.7 : 1
      }}
    >
      <ListItemIcon>
        <Checkbox
          edge="start"
          checked={tarea.completada}
          onChange={() => onToggleCompletada(tarea.id)}
          color="primary"
        />
      </ListItemIcon>

      {isEditing ? (
        <Box sx={{ flexGrow: 1, mr: 2 }}>
          <TextField
            fullWidth
            variant="outlined"
            size="small"
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
            autoFocus
          />
          <Box sx={{ mt: 1, display: 'flex', gap: 1 }}>
            <IconButton onClick={handleSaveClick} color="primary" size="small">
              <SaveIcon />
            </IconButton>
            <IconButton onClick={handleCancelClick} color="secondary" size="small">
              <CancelIcon />
            </IconButton>
          </Box>
        </Box>
      ) : (
        <>
          <ListItemText
            primary={
              <Typography
                variant="body1"
                sx={{
                  textDecoration: tarea.completada ? 'line-through' : 'none',
                  color: tarea.completada ? 'text.secondary' : 'text.primary'
                }}
              >
                {tarea.texto}
              </Typography>
            }
            secondary={
              <Box sx={{ mt: 0.5 }}>
                <Chip
                  label={formatFecha(tarea.fecha)}
                  size="small"
                  variant="outlined"
                  color="primary"
                />
                {tarea.completada && (
                  <Chip
                    label="Completada"
                    size="small"
                    color="success"
                    sx={{ ml: 1 }}
                  />
                )}
              </Box>
            }
          />
          <Box>
            <IconButton
              onClick={handleEditClick}
              color="primary"
              disabled={tarea.completada}
            >
              <EditIcon />
            </IconButton>
            <IconButton
              onClick={() => onEliminarTarea(tarea.id)}
              color="error"
            >
              <DeleteIcon />
            </IconButton>
          </Box>
        </>
      )}
    </ListItem>
  );
}

export default Tarea;