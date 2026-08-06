import React from 'react';
import { Calendar, ShieldCheck, Clock, Star, MessageSquare, ArrowRight } from 'lucide-react';

export default function Hero({ onOpenBooking }) {
  return (
    <section id="inicio" className="relative pt-12 pb-20 lg:pt-20 lg:pb-32 overflow-hidden bg-gradient-to-b from-teal-50/50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950">
      {/* Decorative gradient glow circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-teal-400/20 to-cyan-400/20 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Action Buttons */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-100/80 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-300 font-semibold text-sm">
              <span className="flex h-2 w-2 rounded-full bg-teal-500 animate-ping" />
              <span>Plataforma Médica 3.0 • Telemedicina & Presencial</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
              Cuidado Médico de Excelencia.<br />
              <span className="bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                Citas Médicas en Segundos.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Agenda tu consulta médica sin filas ni esperas telefónicas. Conecta con médicos altamente calificados y recibe confirmaciones instantáneas en tu WhatsApp.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => onOpenBooking()}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-700 hover:to-teal-600 shadow-xl shadow-teal-500/25 hover:shadow-teal-500/40 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 text-lg"
              >
                <Calendar className="w-5 h-5" /> Agendar Cita Ahora
              </button>

              <a
                href="#servicios"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl font-semibold text-slate-700 dark:text-slate-200 border-2 border-slate-200 dark:border-slate-800 hover:border-teal-500 hover:text-teal-600 dark:hover:text-teal-400 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm transition-all flex items-center justify-center gap-2 text-lg"
              >
                Ver Especialidades <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Metrics Quick Highlights */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800/80 grid grid-cols-3 gap-4 max-w-xl mx-auto lg:mx-0">
              <div className="text-left">
                <div className="text-2xl sm:text-3xl font-extrabold text-teal-600 dark:text-teal-400">+10,000</div>
                <div className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">Citas Agendadas</div>
              </div>
              <div className="text-left border-l border-slate-200 dark:border-slate-800 pl-4">
                <div className="text-2xl sm:text-3xl font-extrabold text-cyan-600 dark:text-cyan-400">24/7</div>
                <div className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">Atención Digital</div>
              </div>
              <div className="text-left border-l border-slate-200 dark:border-slate-800 pl-4">
                <div className="text-2xl sm:text-3xl font-extrabold text-teal-600 dark:text-teal-400">99.2%</div>
                <div className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">Satisfacción</div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Graphic & Floating Badges */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 transform lg:rotate-1 hover:rotate-0 transition-transform duration-500">
                <img
                  src="/images/hero.jpg"
                  alt="Doctora atendiendo consultas en SaludConnect"
                  className="w-full h-[460px] object-cover"
                />
              </div>

              {/* Floating Badge 1 - Top Left */}
              <div className="absolute -top-6 -left-6 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3 animate-float">
                <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">4.9 / 5.0 Rating</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">+2,500 Pacientes alegres</div>
                </div>
              </div>

              {/* Floating Badge 2 - Bottom Right */}
              <div className="absolute -bottom-6 -right-6 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3 animate-float" style={{ animationDelay: '2s' }}>
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">Recordatorio Enviado</div>
                  <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Vía WhatsApp instantáneo</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
