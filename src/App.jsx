import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Specialties from './components/Specialties';
import HowItWorks from './components/HowItWorks';
import Doctors from './components/Doctors';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedSpecialty, setSelectedSpecialty] = useState('Medicina General');

  useEffect(() => {
    const savedTheme = localStorage.getItem('saludconnect_theme');
    if (savedTheme === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDark = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('saludconnect_theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('saludconnect_theme', 'light');
      }
      return next;
    });
  };

  const handleOpenBooking = (spec = 'Medicina General') => {
    setSelectedSpecialty(spec);
    setIsBookingOpen(true);
  };

  const handleSelectDoctor = (spec) => {
    setSelectedSpecialty(spec);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar
        onOpenBooking={() => handleOpenBooking('Medicina General')}
        isDark={isDark}
        toggleDark={toggleDark}
      />

      <main>
        <Hero onOpenBooking={() => handleOpenBooking('Medicina General')} />
        <Specialties onSelectSpecialty={handleOpenBooking} />
        <HowItWorks onOpenBooking={() => handleOpenBooking('Medicina General')} />
        <Doctors onSelectDoctor={handleSelectDoctor} />
        <Testimonials />
      </main>

      <Footer />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultSpecialty={selectedSpecialty}
      />
    </div>
  );
}
