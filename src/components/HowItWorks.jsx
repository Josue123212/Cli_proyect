import React from 'react';
import { Search, CalendarCheck, CheckCircle2, ArrowRight } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Elige tu Especialidad',
    description: 'Selecciona la rama médica que necesitas o busca por el nombre del doctor o clínica de tu preferencia.',
    icon: Search,
    color: 'bg-teal-500'
  },
  {
    number: '02',
    title: 'Selecciona Médico y Horario',
    description: 'Compara perfiles, calificaciones de pacientes y elige el horario presencial o virtual que mejor se adapte a tu agenda.',
    icon: CalendarCheck,
    color: 'bg-cyan-500'
  },
  {
    number: '03',
    title: 'Confirma tu Cita',
    description: 'Ingresa tus datos de contacto básicos y recibe al instante tu ticket digital y recordatorio por WhatsApp.',
    icon: CheckCircle2,
    color: 'bg-emerald-500'
  }
];

export default function HowItWorks({ onOpenBooking }) {
  return (
    <section id="como-funciona" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-sm font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest">
            Proceso Ágil y Sencillo
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            ¿Cómo Funciona SaludConnect?
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            Diseñado para ser rápido, accesible y sin complicaciones. Tu cita lista en menos de 1 minuto.
          </p>
        </div>

        {/* 3 Step Cards Container */}
        <div className="grid md:grid-cols-3 gap-8 relative">

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className={`w-14 h-14 rounded-2xl ${step.color} text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-4xl font-extrabold text-slate-200 dark:text-slate-800">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <span>Paso {idx + 1} de 3</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Box */}
        <div className="mt-16 text-center">
          <button
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-700 hover:to-teal-600 shadow-xl shadow-teal-500/25 hover:shadow-teal-500/40 hover:-translate-y-1 transition-all text-lg"
          >
            Probar Ahora y Agendar Cita <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
