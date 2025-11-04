import React from 'react';
import { ButtonGroup, Button, Box, Typography } from '@mui/material';
import SortIcon from '@mui/icons-material/Sort';

function Filtros({ filtrarTareas, cambiarOrden, filtroActual, ordenActual }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Filtros y Orden
      </Typography>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <ButtonGroup variant="outlined" size="small">
          <Button
            onClick={() => filtrarTareas('Todas')}
            variant={filtroActual === 'Todas' ? 'contained' : 'outlined'}
          >
            Todas
          </Button>
          <Button
            onClick={() => filtrarTareas('Pendientes')}
            variant={filtroActual === 'Pendientes' ? 'contained' : 'outlined'}
          >
            Pendientes
          </Button>
          <Button
            onClick={() => filtrarTareas('Completadas')}
            variant={filtroActual === 'Completadas' ? 'contained' : 'outlined'}
          >
            Completadas
          </Button>
        </ButtonGroup>

        <ButtonGroup variant="outlined" size="small">
          <Button
            onClick={() => cambiarOrden('ascendente')}
            variant={ordenActual === 'ascendente' ? 'contained' : 'outlined'}
            startIcon={<SortIcon />}
          >
            Más antiguas primero
          </Button>
          <Button
            onClick={() => cambiarOrden('descendente')}
            variant={ordenActual === 'descendente' ? 'contained' : 'outlined'}
            startIcon={<SortIcon style={{ transform: 'rotate(180deg)' }} />}
          >
            Más recientes primero
          </Button>
        </ButtonGroup>
      </Box>
    </Box>
  );
}

export default Filtros;