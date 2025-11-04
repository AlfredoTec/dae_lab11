import React, { useState } from 'react';
import { Container, Typography, Paper, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import TareaForm from './TareaForm';
import ListaTareas from './ListaTareas';
import Filtros from './Filtros';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  const [tareas, setTareas] = useState([]);
  const [filtro, setFiltro] = useState('Todas');
  const [orden, setOrden] = useState('ascendente');

  const agregarTarea = (texto) => {
    if (!texto.trim()) {
      alert('La tarea no puede estar vacía');
      return;
    }
    
    if (texto.length > 100) {
      alert('La tarea no puede tener más de 100 caracteres');
      return;
    }

    const nuevaTarea = {
      id: Date.now(),
      texto: texto.trim(),
      completada: false,
      fecha: new Date().toISOString()
    };
    
    setTareas([...tareas, nuevaTarea]);
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter(tarea => tarea.id !== id));
  };

  const editarTarea = (id, nuevoTexto) => {
    if (!nuevoTexto.trim()) {
      alert('La tarea no puede estar vacía');
      return;
    }
    
    if (nuevoTexto.length > 100) {
      alert('La tarea no puede tener más de 100 caracteres');
      return;
    }

    setTareas(tareas.map(tarea => 
      tarea.id === id ? { ...tarea, texto: nuevoTexto.trim() } : tarea
    ));
  };

  const toggleCompletada = (id) => {
    setTareas(tareas.map(tarea => 
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    ));
  };

  const filtrarTareas = (tipo) => {
    setFiltro(tipo);
  };

  const cambiarOrden = (nuevoOrden) => {
    setOrden(nuevoOrden);
  };

  const tareasFiltradas = tareas.filter(tarea => {
    if (filtro === 'Completadas') return tarea.completada;
    if (filtro === 'Pendientes') return !tarea.completada;
    return true;
  });

  const tareasOrdenadas = [...tareasFiltradas].sort((a, b) => {
    const fechaA = new Date(a.fecha);
    const fechaB = new Date(b.fecha);
    return orden === 'ascendente' ? fechaA - fechaB : fechaB - fechaA;
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4, mb: 3 }}>
          <Typography variant="h3" component="h1" gutterBottom align="center" color="primary">
            Lista de Tareas
          </Typography>
          <Typography variant="subtitle1" align="center" color="text.secondary" sx={{ mb: 3 }}>
            Organiza tus tareas de manera eficiente
          </Typography>
          
          <TareaForm onAgregarTarea={agregarTarea} />
        </Paper>

        <Paper elevation={3} sx={{ p: 3 }}>
          <Filtros 
            filtrarTareas={filtrarTareas} 
            cambiarOrden={cambiarOrden}
            filtroActual={filtro}
            ordenActual={orden}
          />
          <ListaTareas 
            tareas={tareasOrdenadas}
            onEliminarTarea={eliminarTarea}
            onEditarTarea={editarTarea}
            onToggleCompletada={toggleCompletada}
          />
        </Paper>
      </Container>
    </ThemeProvider>
  );
}

export default App;