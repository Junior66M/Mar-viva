import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/login';
import Register from './pages/registro';
import ZoneSelector from './pages/zona';
import Home from './pages/home';
import Inicio from './pages/inicio';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Register />} />
          <Route path="/zona" element={<ZoneSelector />} />
          <Route path="/home" element={<Home />} />
          <Route path="/inicio" element={<Inicio />} />
      </Routes>
    </Router>
  );
}

export default App;