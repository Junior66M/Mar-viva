import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from "../components/Layout";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login:", { email, password });
  };

  return (
    <Layout>
      <div className="min-h-[80vh] flex flex-col justify-center items-center py-12 px-4 bg-gray-50">
        <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
          
          {/* Banner de Bienvenida */}
          <div className="text-center">
            <div className="mx-auto h-16 w-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
              <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2a10 10 0 00-9.95 9h2.02A8.002 8.002 0 0112 4a8 8 0 018 8c0 3.31-2.01 6.16-4.9 7.39l.78 1.84A10.01 10.01 0 0022 12A10 10 0 0012 2zm-1 8a2 2 0 104 0 2 2 0 00-4 0zm-4 4c0-2.21 3.58-4 8-4s8 1.79 8 4-3.58 4-8 4-8-1.79-8-4z" />
              </svg>
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900">Iniciar sesión</h2>
            <p className="mt-2 text-sm text-gray-600">
              Accede a tu cuenta de <span className="font-semibold text-blue-600">MarViva Chimbote</span>
            </p>
          </div>

          {/* Formulario */}
          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 tracking-wider uppercase mb-1" htmlFor="email">
                  Correo electrónico
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="correo@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 tracking-wider uppercase mb-1" htmlFor="password">
                  Contraseña
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                />
              </div>
            </div>

            <div>
              <Link
                type="submit"
                className="w-full py-3 px-34 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition duration-200 cursor-pointer"to="/zona"
              >
                Iniciar sesión
              </Link>
            </div>

                        <div className="text-center text-sm text-gray-600">
            ¿No tienes cuenta?{" "}
            <Link className="font-medium text-blue-600 hover:text-blue-500 underline" to="/registro">
                Crear una cuenta
            </Link>
            </div>
          </form>

          {/* Aviso Demo */}
          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800 flex items-center gap-2">
            <span>💡</span>
            <div>
              <span className="font-bold">Prueba:</span>{" "}
              <a className="underline text-amber-900" href="mailto:admin@marviva.pe">
                admin@marviva.pe
              </a>{" "}
              <span className="text-amber-700"></span>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}

export default Login;