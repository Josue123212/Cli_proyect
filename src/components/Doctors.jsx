import React, { useState } from 'react';
import { Star, Award, Calendar, Video, MapPin, CheckCircle } from 'lucide-react';

const doctorsList = [
  {
    id: 1,
    name: 'Dr. Mateo Ramírez',
    specialty: 'Cardiólogo Intervencionista',
    image: '/images/doc1.jpg',
    rating: '4.9',
    reviewsCount: 124,
    experience: '14 años de experiencia',
    clinic: 'Centro Médico San José',
    availability: 'Disponible Hoy'
  },
  {
    id: 2,
    name: 'Dra. Elena Ramírez',
    specialty: 'Pediatra & Neonatóloga',
    image: '/images/doc2.jpg',
    rating: '5.0',
    reviewsCount: 210,
    experience: '10 años de experiencia',
    clinic: 'Clínica Infantil Care',
    availability: 'Mañana'
  },
  {
    id: 3,
    name: 'Dra. Sarah Evans',
    specialty: 'Dermatóloga Clínica',
    image: '/images/doc3.jpg',
    rating: '4.8',
    reviewsCount: 95,
    experience: '8 años de experiencia',
    clinic: 'Instituto de la Piel',
    availability: 'Disponible Hoy'
  }
];

export default function Doctors({ onSelectDoctor }) {
  return (
    <section id="doctores" className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-sm font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest">
            Médicos Certificados
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Nuestros Especialistas Destacados
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            Conoce al equipo médico de excelencia disponible para cuidar tu bienestar y el de tu familia.
          </p>
        </div>

        {/* Doctors Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {doctorsList.map((doc) => (
            <div
              key={doc.id}
              className="bg-slate-50 dark:bg-slate-800/80 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Doctor Image Header */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-emerald-500/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md">
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    {doc.availability}
                  </div>
                </div>

                {/* Info Container */}
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                        {doc.name}
                      </h3>
                      <p className="text-sm font-semibold text-teal-600 dark:text-teal-400">{doc.specialty}</p>
                    </div>
                    <div className="flex items-center gap-1 text-sm font-bold text-amber-500 bg-amber-50 dark:bg-amber-950/50 px-2.5 py-1 rounded-xl">
                      <Star className="w-4 h-4 fill-amber-400" />
                      <span>{doc.rating}</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-200/80 dark:border-slate-700/80 text-xs text-slate-600 dark:text-slate-300">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-teal-600" />
                      <span>{doc.experience}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-teal-600" />
                      <span>{doc.clinic}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => onSelectDoctor(doc.specialty, doc.name)}
                  className="w-full py-3.5 rounded-2xl font-bold text-white bg-teal-600 hover:bg-teal-700 transition-colors shadow-md shadow-teal-500/20 flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" /> Reservar Cita
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
