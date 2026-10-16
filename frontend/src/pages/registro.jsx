import React, { useState } from 'react';
import Layout from "../components/Layout";

function Register() {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    confirm_password: "",
    interest_zone: "chimbote"
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Reemplazar por tu lógica real de registro
    console.log("Datos de registro:", formData);
  };

  return (
    <Layout>
      <main className="flex-grow flex items-center justify-center px-4 py-8 md:py-12 bg-[#edf2f7]">
        {/* Tarjeta de Registro */}
        <div className="w-full max-w-[430px] bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
          
          {/* Cabecera oscura de la tarjeta */}
          <div className="bg-[#102d4d] px-6 py-6 text-center text-white flex flex-col items-center">
            <div className="w-13 h-13 p-2.5 rounded-xl bg-[#1b3d63] border border-cyan-500/40 shadow-inner mb-2.5 flex items-center justify-center">
              <span aria-label="Pescador" className="text-2xl leading-none" role="img">🎧</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white mb-0.5">Crear cuenta</h1>
            <p className="text-xs text-slate-300 font-medium">Únete a la comunidad MarViva</p>
          </div>

          {/* Cuerpo del formulario */}
          <form className="p-6 pt-5 space-y-3.5" onSubmit={handleSubmit}>
            {/* Nombre Completo */}
            <div>
              <label className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase mb-1" htmlFor="fullname">
                Nombre completo
              </label>
              <input
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                id="fullname"
                name="fullname"
                type="text"
                placeholder="Kevin Saldaña"
                value={formData.fullname}
                onChange={handleChange}
                required
              />
            </div>

            {/* Correo Electrónico */}
            <div>
              <label className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase mb-1" htmlFor="email">
                Correo electrónico
              </label>
              <input
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                id="email"
                name="email"
                type="email"
                placeholder="correo@ejemplo.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Contraseña */}
            <div>
              <label className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase mb-1" htmlFor="password">
                Contraseña
              </label>
              <input
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            {/* Confirmar Contraseña */}
            <div>
              <label className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase mb-1" htmlFor="confirm_password">
                Confirmar contraseña
              </label>
              <input
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                id="confirm_password"
                name="confirm_password"
                type="password"
                placeholder="••••••••"
                value={formData.confirm_password}
                onChange={handleChange}
                required
              />
            </div>

            {/* Zona de Interés */}
            <div>
              <label className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase mb-1" htmlFor="interest_zone">
                Zona de interés
              </label>
              <div className="relative">
                <select
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 pr-8"
                  id="interest_zone"
                  name="interest_zone"
                  value={formData.interest_zone}
                  onChange={handleChange}
                >   
                  <option value="samanco">Nuevo Chimbote</option>
                  <option value="chimbote">Chimbote</option>
                  <option value="coishco">Coishco</option>
                  <option value="nuevo_chimbote">Canta</option>
                  
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-600">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </svg>
                </div>
              </div>
            </div>

            {/* Botón de envío */}
            <div className="pt-2">
              <button
                className="w-full py-2.5 px-4 bg-[#196cc7] hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 cursor-pointer"
                type="submit"
              >
                Crear cuenta
              </button>
            </div>

            {/* Enlace para ir al Login */}
            <div className="text-center pt-1.5 pb-0.5">
              <p className="text-[11px] text-slate-500">
                ¿Ya tienes cuenta?{" "}
                <a className="text-[#196cc7] hover:underline font-semibold ml-0.5" href="/login">
                  Iniciar sesión
                </a>
              </p>
            </div>
          </form>

        </div>
      </main>
    </Layout>
  );
}

export default Register;