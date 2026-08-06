import React from 'react';
import { Activity, ShieldCheck, Lock, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-cyan-500 flex items-center justify-center text-white font-bold">
                <Activity className="w-6 h-6" />
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-white">
                Salud<span className="text-teal-400">Connect</span>
              </span>
            </a>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Plataforma tecnológica de vanguardia para la gestión de citas médicas, telemedicina en alta definición y agenda digital para consultorios de América Latina.
            </p>

            <div className="flex items-center gap-4 pt-2 text-xs font-semibold text-slate-400">
              <span className="flex items-center gap-1 text-emerald-400">
                <ShieldCheck className="w-4 h-4" /> Certificación HIPAA
              </span>
              <span className="flex items-center gap-1 text-teal-400">
                <Lock className="w-4 h-4" /> ISO 27001
              </span>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="font-bold text-white text-base mb-4">Navegación</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#inicio" className="hover:text-teal-400 transition-colors">Inicio</a></li>
              <li><a href="#servicios" className="hover:text-teal-400 transition-colors">Especialidades</a></li>
              <li><a href="#como-funciona" className="hover:text-teal-400 transition-colors">Cómo Funciona</a></li>
              <li><a href="#doctores" className="hover:text-teal-400 transition-colors">Doctores Destacados</a></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="font-bold text-white text-base mb-4">Institucional</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#" className="hover:text-teal-400 transition-colors">Sobre Nosotros</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Para Clínicas y Médicos</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Aviso de Privacidad</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Términos del Servicio</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="font-bold text-white text-base mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-teal-400" />
                <span>contacto@saludconnect.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-teal-400" />
                <span>+52 (55) 8432-9000</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-teal-400" />
                <span>Av. Reforma 405, CDMX</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>&copy; 2026 SaludConnect Inc. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300">Privacidad</a>
            <a href="#" className="hover:text-slate-300">Seguridad</a>
            <a href="#" className="hover:text-slate-300">Cookies</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
