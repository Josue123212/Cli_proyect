import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Camila Mendoza',
    role: 'Paciente de Pediatría',
    comment: 'Agendar la cita de mi hijo con la Dra. Elena tomó menos de un minuto. El recordatorio por WhatsApp me salvó de olvidar el horario.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 2,
    name: 'Ing. Rodrigo Silva',
    role: 'Paciente de Cardiología',
    comment: 'Excelente plataforma. La atención fue puntual, me enviaron mi voucher con QR al teléfono e hice mi videoconsulta desde la oficina.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 3,
    name: 'Dra. Beatriz Paredes',
    role: 'Directora de Clínica San José',
    comment: 'Redujimos el ausentismo de pacientes en un 40% desde que integramos SaludConnect en nuestra agenda médica.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-sm font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest">
            Experiencias Reales
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Lo que Dicen Nuestros Pacientes y Médicos
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-teal-500"
                />
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">{rev.name}</h4>
                  <div className="flex items-center gap-1 text-xs text-teal-600 dark:text-teal-400 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {rev.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
