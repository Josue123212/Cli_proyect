import React from 'react';
import { HeartPulse, Stethoscope, Baby, Smile, Sparkles, Brain, ArrowRight } from 'lucide-react';

const specialtiesList = [
  {
    id: 'medicina-general',
    name: 'Medicina General',
    icon: Stethoscope,
    description: 'Diagnóstico preventivo, evaluaciones integrales y chequeos de rutina para toda la familia.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'pediatria',
    name: 'Pediatría',
    icon: Baby,
    description: 'Cuidado especializado y afectuoso para lactantes, niños y adolescentes.',
    color: 'from-pink-500 to-rose-500'
  },
  {
    id: 'odontologia',
    name: 'Odontología',
    icon: Smile,
    description: 'Salud bucal integral, limpieza profunda, ortodoncia y diseño de sonrisa.',
    color: 'from-amber-500 to-orange-500'
  },
  {
    id: 'cardiologia',
    name: 'Cardiología',
    icon: HeartPulse,
    description: 'Atención especializada para la salud cardiovascular, electrocardiogramas y presión.',
    color: 'from-emerald-500 to-teal-500'
  },
  {
    id: 'dermatologia',
    name: 'Dermatología',
    icon: Sparkles,
    description: 'Cuidado de la piel, control de acné, revisión de lunares y dermatología médica.',
    color: 'from-purple-500 to-indigo-500'
  },
  {
    id: 'neurologia',
    name: 'Neurología',
    icon: Brain,
    description: 'Evaluación del sistema nervioso, manejo de migrañas, sueño y neurología clínica.',
    color: 'from-teal-500 to-cyan-600'
  }
];

export default function Specialties({ onSelectSpecialty }) {
  return (
    <section id="servicios" className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-sm font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest">
            Nuestros Servicios & Especialidades
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Especialistas Calificados a tu Disposición
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            Explora las ramas médicas disponibles y agenda tu consulta con doctores certificados en minutos.
          </p>
        </div>

        {/* Specialties Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {specialtiesList.map((spec) => {
            const Icon = spec.icon;
            return (
              <div
                key={spec.id}
                onClick={() => onSelectSpecialty(spec.name)}
                className="group relative bg-slate-50 dark:bg-slate-800/80 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 hover:border-teal-500/80 hover:shadow-xl hover:shadow-teal-500/10 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${spec.color} text-white flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                    {spec.name}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                    {spec.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-sm font-bold text-teal-600 dark:text-teal-400 group-hover:translate-x-1 transition-transform">
                  <span>Agendar Consulta</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
