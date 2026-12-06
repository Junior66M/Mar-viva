import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import playaCLima from "../img/playa-clima.jpg";
import estadomarPuertos from '../img/estadomar-puertos.jpg';
import temporadaPesca from '../img/temporada-pesca.jpg';
import portadaHom from '../img/portada-hom.jpg';
import "../style/global.css";
import { Link } from "react-router-dom";

function App() {
  return (
    <div className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col">

      <Header />

     
      <main className="flex-1 flex flex-col">
        <section className="bg-light-primary text-on-nav">
          <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col items-start gap-gutter-md">

              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-nav-bg border border-accent-cyan text-accent-cyan">
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  sensors
                </span>
                <span className="font-label text-label-sm uppercase">
                  Tu portal náutico y meteorológico en tiempo real
                </span>
              </span>

              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-nav text-balance">
                El pulso del mar en tus manos,{" "}
                <span className="text-accent-cyan">
                  antes de zarpar.
                </span>
              </h1>

              <p className="font-body text-body-ml text-on-nav-muted max-w-prose text-pretty">
                Monitorea el oleaje, vientos, pronóstico del clima 
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">


              </div>
            </div>


            <div className="lg:col-span-5">
              <article className="bg-light-surface-container text-light-on-surface rounded-lg overflow-hidden shadow-md border border-light-outline-variant">

                <div className="relative h-64 w-full">
                  
                  <img
                src={portadaHom}
                alt="Portada de inicio"
                className="w-full h-full object-cover"
              />

                  <div className="absolute top-3 left-3 inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-open-bg text-on-status-open-bg border border-status-open">
                    <span className="w-2 h-2 rounded-full bg-status-open shrink-0" aria-hidden="true"></span>
                    <span className="font-label text-label-sm">
                      
                    </span>
                  </div>
                </div>

               
              </article>
            </div>

          </div>
        </section>

        {/* Main Modules */}
        <section className="max-w-7xl w-full mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm">

            <div>
              <span className="font-label text-label-sm uppercase text-light-secondary">
                Módulos principales
              </span>

              <h2 className="font-headline text-headline-md text-light-on-surface">
                Todo lo que necesitas antes de salir a faenar
              </h2>
            </div>

            <span className="font-body text-body-sm text-light-on-surface-muted">
              Datos actualizados de DICAPI, IMARPE y PRODUCE
            </span>

          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">

            {/* Card 1: Estado del Mar */}
            <article className="h-full bg-light-surface-container border border-light-outline-variant rounded-md overflow-hidden shadow-sm flex flex-col">

              <div className="relative h-48 w-full shrink-0">

                <img
                    src={estadomarPuertos}
                    alt="Estado del mar en los puertos"
                    className="w-full h-full object-cover"
                  />

                <span className="absolute bottom-3 left-3 inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-open-bg text-on-status-open-bg border border-status-open">
                  <span className="w-2 h-2 rounded-full bg-status-open shrink-0" aria-hidden="true"></span>
                  <span className="font-label text-label-sm">
                    128 puertos abiertos
                  </span>
                </span>

              </div>

              <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">

                <div className="flex flex-col gap-gutter-xs">

                  <div className="flex items-center gap-gutter-xs text-light-secondary">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      waves
                    </span>

                    <h3 className="font-title text-title-lg text-light-on-surface">
                      Estado del Mar y Puertos
                    </h3>
                  </div>

                  <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                    Consulta qué caletas y terminales están abiertos o con cierre parcial según los avisos oficiales de DICAPI.
                  </p>

                </div>

                <Link
              to="/estado-mar"
              className="inline-flex items-center gap-gutter-xs text-light-secondary hover:underline"
              >
              <span className="font-label text-label-lg">
                Explorar puertos
              </span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                chevron_right
              </span>
            </Link>

              </div>
            </article>

            {/* Card 2: Clima Marino */}
            <article className="h-full bg-light-surface-container border border-light-outline-variant rounded-md overflow-hidden shadow-sm flex flex-col">

              <div className="relative h-48 w-full shrink-0">

                <img
                  src={playaCLima}
                  alt="Cielo despejado y brisa marina sobre el océano Pacífico"
                  className="w-full h-full object-cover"
                />

                <span className="absolute bottom-3 left-3 inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface border border-light-outline">
                  <span className="material-symbols-outlined text-body-md text-light-secondary" aria-hidden="true">
                    wb_sunny
                  </span>
                  <span className="font-label text-label-sm">
                    19 °C · Viento 12 kt
                  </span>
                </span>

              </div>

              <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">

                <div className="flex flex-col gap-gutter-xs">

                  <div className="flex items-center gap-gutter-xs text-light-secondary">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      air
                    </span>

                    <h3 className="font-title text-title-lg text-light-on-surface">
                      Clima y Vientos Costeros
                    </h3>
                  </div>

                  <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                    Revisa la dirección del viento, presión atmosférica y visibilidad marítima por horas para Chimbote y Ancash.
                  </p>

                </div>

               <Link
                to="/clima"
                className="inline-flex items-center gap-gutter-xs text-light-secondary hover:underline"
              >
                <span className="font-label text-label-lg">
                  Ver pronóstico
                </span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  chevron_right
                </span>
              </Link>

              </div>
            </article>

            {/* Card 3: Temporada de Pesca */}
            <article className="h-full bg-light-surface-container border border-light-outline-variant rounded-md overflow-hidden shadow-sm flex flex-col">

              <div className="relative h-48 w-full shrink-0">

                  <img
                  src={temporadaPesca}
                  alt="Temporada de pesca"
                  className="w-full h-full object-cover"
                />

                <span className="absolute bottom-3 left-3 inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-partial-bg text-on-status-partial-bg border border-status-partial">
                  <span className="w-2 h-2 rounded-full bg-status-partial shrink-0" aria-hidden="true"></span>
                  <span className="font-label text-label-sm">
                    Veda parcial · Revisar zona
                  </span>
                </span>

              </div>

              <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">

                <div className="flex flex-col gap-gutter-xs">

                  <div className="flex items-center gap-gutter-xs text-light-secondary">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      phishing
                    </span>

                    <h3 className="font-title text-title-lg text-light-on-surface">
                      Temporada y Pesca
                    </h3>
                  </div>

                  <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                    Sigue el estado de las vedas, cuotas de anchoveta y resoluciones oficiales publicadas por IMARPE y PRODUCE.
                  </p>

                </div>

                
                 <Link
                to="/temporada"
                className="inline-flex items-center gap-gutter-xs text-light-secondary hover:underline"
              >
                <span className="font-label text-label-lg">
                  Ver Teporada
                </span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  chevron_right
                </span>
              </Link>   
                  
           

              </div>
            </article>

          </div>
        </section>

      </main>

      <Footer />

    </div>
  );
}

export default App;