import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/home';
import Login from './pages/login';
import Register from './pages/registro';
import ZoneSelector from './pages/zona';
import Clima from './pages/clima';
import EstadoMar from './pages/estado-mar';
import TemporadaPesca from './pages/temporada';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Register />} />
        <Route path="/zona" element={<ZoneSelector />} />
        <Route path="/clima" element={<Clima />} />
        <Route path="/estado-mar" element={<EstadoMar />} />
        <Route path="/temporada" element={<TemporadaPesca />} />

        {/* Redirección si ingresan a una ruta que no existe */}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </Router>
  );
}

export default App;