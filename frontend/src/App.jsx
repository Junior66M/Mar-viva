import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/login';
import Register from './pages/registro';
import ZoneSelector from './pages/zona';
import Home from './pages/home';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Register />} />
          <Route path="/zona" element={<ZoneSelector />} />
          <Route path="/home" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;