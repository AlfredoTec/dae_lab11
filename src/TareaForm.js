import React, { useState } from 'react';
import { TextField, Button, Box, Alert } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

function TareaForm({ onAgregarTarea }) {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!inputValue.trim()) {
      setError('La tarea no puede estar vacía');
      return;
    }
    
    if (inputValue.length > 100) {
      setError('La tarea no puede tener más de 100 caracteres');
      return;
    }

    setError('');
    onAgregarTarea(inputValue);
    setInputValue('');
  };

  const handleChange = (e) => {
    setInputValue(e.target.value);
    if (error) setError('');
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 2 }}>
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Escribe una nueva tarea..."
          value={inputValue}
          onChange={handleChange}
          error={!!error}
          helperText={error || `${inputValue.length}/100 caracteres`}
          size="small"
        />
        <Button
          type="submit"
          variant="contained"
          startIcon={<AddIcon />}
          sx={{ minWidth: 'auto', px: 2 }}
        >
          Agregar
        </Button>
      </Box>
    </Box>
  );
}

export default TareaForm;