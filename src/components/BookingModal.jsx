import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, CheckCircle2, QrCode, Printer, MapPin, Video, Hospital } from 'lucide-react';

const doctorsBySpecialty = {
  'Medicina General': [
    { name: 'Dr. Alejandro Restrepo', clinic: 'Centro Médico Central' },
    { name: 'Dra. María José Morales', clinic: 'Sede Norte SaludConnect' }
  ],
  'Pediatría': [
    { name: 'Dra. Elena Ramírez', clinic: 'Clínica Infantil Care' },
    { name: 'Dr. Carlos Mendoza', clinic: 'Centro Pediátrico del Sol' }
  ],
  'Odontología': [
    { name: 'Dr. Roberto Blanc', clinic: 'SmileDental Studio' },
    { name: 'Dra. Lucía Torres', clinic: 'Centro Odontológico' }
  ],
  'Cardiología': [
    { name: 'Dr. Mateo Ramírez', clinic: 'Centro Médico San José' },
    { name: 'Dra. Sofía Alarcón', clinic: 'Hospital del Corazón' }
  ],
  'Dermatología': [
    { name: 'Dra. Sarah Evans', clinic: 'Instituto de la Piel' },
    { name: 'Dr. Alejandro Vargas', clinic: 'Dermatología Especializada' }
  ],
  'Neurología': [
    { name: 'Dr. Fernando Ruiz', clinic: 'Instituto de Neurociencias' }
  ]
};

const availableSlots = ['08:30 AM', '09:15 AM', '10:30 AM', '11:45 AM', '02:00 PM', '03:30 PM', '04:45 PM', '06:00 PM'];

export default function BookingModal({ isOpen, onClose, defaultSpecialty }) {
  const [step, setStep] = useState(1);
  const [specialty, setSpecialty] = useState(defaultSpecialty || 'Medicina General');
  const [doctor, setDoctor] = useState('');
  const [modality, setModality] = useState('Presencial');
  const [date, setDate] = useState('2026-08-06');
  const [selectedSlot, setSelectedSlot] = useState('10:30 AM');

  // Patient info
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [reason, setReason] = useState('');

  // Ticket payload
  const [ticketData, setTicketData] = useState(null);

  useEffect(() => {
    if (defaultSpecialty) {
      setSpecialty(defaultSpecialty);
    }
  }, [defaultSpecialty]);

  useEffect(() => {
    const docs = doctorsBySpecialty[specialty] || [];
    if (docs.length > 0) {
      setDoctor(docs[0].name);
    }
  }, [specialty]);

  if (!isOpen) return null;

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!name || !phone || !email) {
      alert('Por favor completa Nombre, Teléfono y Correo Electrónico.');
      return;
    }

    const reservationCode = 'MED-' + Math.floor(10000 + Math.random() * 90000);
    setTicketData({
      code: reservationCode,
      specialty,
      doctor,
      modality,
      date,
      time: selectedSlot,
      patientName: name,
    });
    setStep(4);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Reserva de Cita Médica</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Confirmación inmediata y sin filas</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Wizard Steps Bar */}
        <div className="px-8 pt-6 pb-2">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 dark:bg-slate-800 -translate-y-1/2 z-0" />
            {[1, 2, 3, 4].map((num) => (
              <div
                key={num}
                className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                  step === num
                    ? 'bg-teal-600 text-white ring-4 ring-teal-100 dark:ring-teal-950 scale-110'
                    : step > num
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700'
                }`}
              >
                {step > num ? <CheckCircle2 className="w-5 h-5" /> : num}
              </div>
            ))}
          </div>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 overflow-y-auto flex-1">
          
          {/* STEP 1: Specialty & Doctor */}
          {step === 1 && (
            <div className="space-y-6">
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">1. Selecciona Especialidad y Médico</h4>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">Especialidad</label>
                <select
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-teal-500 outline-none"
                >
                  {Object.keys(doctorsBySpecialty).map((spec) => (
                    <option key={spec} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">Médico Disponible</label>
                <select
                  value={doctor}
                  onChange={(e) => setDoctor(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-teal-500 outline-none"
                >
                  {(doctorsBySpecialty[specialty] || []).map((doc) => (
                    <option key={doc.name} value={doc.name}>{doc.name} — {doc.clinic}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">Modalidad de Consulta</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setModality('Presencial')}
                    className={`p-4 rounded-xl border flex items-center justify-center gap-2 font-bold transition-all ${
                      modality === 'Presencial'
                        ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 shadow-sm'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Hospital className="w-5 h-5" /> Presencial
                  </button>

                  <button
                    type="button"
                    onClick={() => setModality('Telemedicina')}
                    className={`p-4 rounded-xl border flex items-center justify-center gap-2 font-bold transition-all ${
                      modality === 'Telemedicina'
                        ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 shadow-sm'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Video className="w-5 h-5" /> Videoconsulta
                  </button>
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full py-4 rounded-xl font-bold text-white bg-teal-600 hover:bg-teal-700 transition-colors shadow-lg shadow-teal-500/25"
              >
                Siguiente: Horario →
              </button>
            </div>
          )}

          {/* STEP 2: Date & Time */}
          {step === 2 && (
            <div className="space-y-6">
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">2. Fecha y Horario Deseado</h4>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">Fecha de Atención</label>
                <input
                  type="date"
                  value={date}
                  min="2026-08-05"
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-3">Bloques de Hora Disponibles</label>
                <div className="grid grid-cols-4 gap-3">
                  {availableSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-3 px-2 rounded-xl text-xs font-bold transition-all border ${
                        selectedSlot === slot
                          ? 'border-teal-500 bg-teal-600 text-white shadow-md'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-400'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => setStep(1)}
                  className="w-1/3 py-4 rounded-xl font-bold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  ← Atrás
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="w-2/3 py-4 rounded-xl font-bold text-white bg-teal-600 hover:bg-teal-700 transition-colors shadow-lg shadow-teal-500/25"
                >
                  Siguiente: Mis Datos →
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Patient Information Form */}
          {step === 3 && (
            <form onSubmit={handleConfirm} className="space-y-4">
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">3. Datos del Paciente</h4>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Nombre Completo *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Juan Carlos Pérez"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">WhatsApp / Teléfono *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+52 55 1234 5678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Correo Electrónico *</label>
                  <input
                    type="email"
                    required
                    placeholder="juan@ejemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Motivo de Consulta (Opcional)</label>
                <input
                  type="text"
                  placeholder="Ej. Chequeo general, consulta de seguimiento"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-1/3 py-4 rounded-xl font-bold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  ← Atrás
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 shadow-xl shadow-teal-500/25 transition-all"
                >
                  ✓ Confirmar Reserva
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: Digital Confirmation Ticket */}
          {step === 4 && ticketData && (
            <div className="text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto text-2xl">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h4 className="text-2xl font-extrabold text-slate-900 dark:text-white">¡Cita Confirmada con Éxito!</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">Hemos enviado los detalles y el recordatorio a tu WhatsApp.</p>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800/60 p-6 rounded-2xl border-2 border-dashed border-teal-500/50 text-left space-y-4">
                <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-700 pb-3">
                  <div>
                    <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider">Código de Reserva</span>
                    <div className="text-xl font-extrabold text-slate-900 dark:text-white font-mono">{ticketData.code}</div>
                  </div>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded-full text-xs font-bold">
                    {ticketData.modality}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-slate-400 text-xs block">Especialidad & Médico:</span>
                    <strong className="text-slate-800 dark:text-slate-100">{ticketData.doctor}</strong>
                    <div className="text-xs text-teal-600 dark:text-teal-400">{ticketData.specialty}</div>
                  </div>
                  <div>
                    <span className="text-slate-400 text-xs block">Fecha y Hora:</span>
                    <strong className="text-slate-800 dark:text-slate-100">{ticketData.date}</strong>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{ticketData.time}</div>
                  </div>
                </div>

                <div className="flex items-center justify-center pt-2">
                  <div className="bg-white p-3 rounded-xl border border-slate-200 flex flex-col items-center gap-1">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${ticketData.code}`}
                      alt="QR Voucher"
                      className="w-24 h-24"
                    />
                    <span className="text-[10px] text-slate-400 font-mono">Presentar en Recepción</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handlePrint}
                  className="w-1/2 py-3.5 rounded-xl font-bold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Printer className="w-4 h-4" /> Imprimir Voucher
                </button>
                <button
                  onClick={onClose}
                  className="w-1/2 py-3.5 rounded-xl font-bold text-white bg-teal-600 hover:bg-teal-700 transition-colors"
                >
                  Finalizar
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
