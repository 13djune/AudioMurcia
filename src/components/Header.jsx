import React, { useState, useEffect } from 'react';
import { IconPhone, IconWhatsApp, IconCalendar } from './Icons';

function Header({ isLargeFont, onToggleFontSize }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 left-0 w-full max-w-full overflow-x-clip z-50 bg-white border-b-2 border-neutral-200 shadow-sm">
      {/* Barra superior informativa y accesibilidad */}
      <div className="bg-[#1D1D1B] text-white py-1.5 px-3 sm:px-5 lg:px-6 text-xs sm:text-sm font-semibold">
        <div className="w-full flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <IconCalendar className="w-4 h-4 text-[#E99229] shrink-0" aria-hidden="true" />
            <span className="font-semibold text-white truncate">
              Las Torres de Cotillas, Murcia — <strong className="text-[#E99229] font-extrabold">Lunes a jueves</strong> de 9:30 a 13:30 y de 17:00 a 20:00
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="https://audiologiareal.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer hidden md:inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white hover:text-[#ADD4BB] transition-colors px-2.5 py-1.5 min-h-[40px] rounded-lg hover:bg-neutral-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E99229]"
              title="Visitar la web de la Red R.E.A.L."
            >
              <img
                src="/images/logo-red-real.png"
                alt=""
                aria-hidden="true"
                className="w-5 h-5 rounded-full object-contain shrink-0"
              />
              <span>Red R.E.A.L.</span>
            </a>

            <button
              type="button"
              onClick={onToggleFontSize}
              className={`cursor-pointer min-h-[40px] px-3 py-1.5 rounded-lg font-extrabold text-xs sm:text-sm transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E99229] ${
                isLargeFont
                  ? 'bg-[#E99229] text-[#1D1D1B] ring-2 ring-white'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-600'
              }`}
              aria-label={isLargeFont ? 'Reducir tamaño de letra al tamaño normal' : 'Aumentar tamaño de letra para facilitar la lectura'}
              title="Ajustar tamaño de letra para facilitar la lectura"
            >
              <span className="font-extrabold leading-none">A{isLargeFont ? '−' : '+'}</span>
              <span>{isLargeFont ? 'Normal' : 'Letra grande'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Barra de navegación principal a ancho completo sin desbordamiento */}
      <div className="w-full px-3 sm:px-5 lg:px-6 py-2.5 sm:py-3 flex justify-between items-center gap-2 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="cursor-pointer flex items-center gap-2.5 text-[#1D1D1B] rounded-xl px-1.5 py-1 min-h-[48px] text-left shrink-0 hover:bg-neutral-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1B]"
          aria-label="AudioMurcia, volver al inicio de la página"
        >
          <img
            src="/images/isotipo-audiomurcia.png"
            alt="Logotipo de AudioMurcia"
            className="h-9 sm:h-10 w-auto object-contain shrink-0"
          />
          <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1D1D1B] leading-none whitespace-nowrap">
            Audio<span className="text-[#C2410C]">Murcia</span>
          </span>
        </button>

        {/* Navegación de escritorio activada en xl para evitar colisiones o desbordamiento */}
        <nav aria-label="Navegación principal" className="hidden xl:flex items-center gap-1 text-sm font-bold text-[#1D1D1B] min-w-0">
          <button
            type="button"
            onClick={() => scrollToSection('servicios')}
            className="cursor-pointer min-h-[48px] px-3 py-2.5 rounded-xl hover:bg-neutral-100 hover:text-[#C2410C] active:bg-neutral-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1B]"
          >
            Servicios
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('primera-visita')}
            className="cursor-pointer min-h-[48px] px-3 py-2.5 rounded-xl hover:bg-neutral-100 hover:text-[#C2410C] active:bg-neutral-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1B]"
          >
            Primera visita
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('audifonos')}
            className="cursor-pointer min-h-[48px] px-3 py-2.5 rounded-xl hover:bg-neutral-100 hover:text-[#C2410C] active:bg-neutral-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1B]"
          >
            Audífonos
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('equipo')}
            className="cursor-pointer min-h-[48px] px-3 py-2.5 rounded-xl hover:bg-neutral-100 hover:text-[#C2410C] active:bg-neutral-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1B]"
          >
            Equipo
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('contacto')}
            className="cursor-pointer min-h-[48px] px-3 py-2.5 rounded-xl hover:bg-neutral-100 hover:text-[#C2410C] active:bg-neutral-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1B]"
          >
            Contacto
          </button>
        </nav>

        {/* Acciones a la derecha: teléfonos compactos en pantallas medianas/grandes + botón menú */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="tel:+34968022960"
            className="cursor-pointer hidden md:inline-flex min-h-[46px] items-center gap-2 bg-[#1D1D1B] hover:bg-neutral-800 text-white font-extrabold text-sm px-3.5 py-2.5 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1B]"
            aria-label="Llamar al teléfono fijo 968 02 29 60"
          >
            <IconPhone className="w-4 h-4 text-[#E99229] shrink-0" aria-hidden="true" />
            <span className="tabular-nums">968 02 29 60</span>
          </a>

          <a
            href="https://wa.me/34611085841"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer hidden lg:inline-flex min-h-[46px] items-center gap-2 bg-[#065F46] hover:bg-[#044E39] text-white font-extrabold text-sm px-3.5 py-2.5 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46]"
            aria-label="Escribir o llamar por WhatsApp al 611 08 58 41"
          >
            <IconWhatsApp className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
            <span className="tabular-nums">611 08 58 41</span>
          </a>

          <button
            type="button"
            className="cursor-pointer xl:hidden min-w-[48px] min-h-[48px] p-2.5 rounded-xl text-[#1D1D1B] bg-neutral-50 hover:bg-neutral-100 active:bg-neutral-200 border-2 border-neutral-300 flex items-center justify-center transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1B]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Menú desplegable para pantallas menores de xl con objetivos táctiles amplios */}
      {menuOpen && (
        <div className="xl:hidden px-4 sm:px-6 pt-2 pb-6 bg-white border-b-2 border-neutral-200 shadow-lg max-h-[82vh] overflow-y-auto">
          <nav aria-label="Menú móvil" className="flex flex-col divide-y divide-neutral-200">
            <button
              type="button"
              className="cursor-pointer min-h-[54px] w-full flex items-center px-3 py-3.5 text-left text-base sm:text-lg font-extrabold text-[#1D1D1B] hover:bg-neutral-50 active:bg-neutral-100 transition-colors"
              onClick={() => scrollToSection('servicios')}
            >
              Servicios audiológicos
            </button>

            <button
              type="button"
              className="cursor-pointer min-h-[54px] w-full flex items-center px-3 py-3.5 text-left text-base sm:text-lg font-extrabold text-[#1D1D1B] hover:bg-neutral-50 active:bg-neutral-100 transition-colors"
              onClick={() => scrollToSection('primera-visita')}
            >
              Así es tu primera visita
            </button>

            <button
              type="button"
              className="cursor-pointer min-h-[54px] w-full flex items-center px-3 py-3.5 text-left text-base sm:text-lg font-extrabold text-[#1D1D1B] hover:bg-neutral-50 active:bg-neutral-100 transition-colors"
              onClick={() => scrollToSection('audifonos')}
            >
              Audífonos Phonak Audéo E
            </button>

            <button
              type="button"
              className="cursor-pointer min-h-[54px] w-full flex items-center px-3 py-3.5 text-left text-base sm:text-lg font-extrabold text-[#1D1D1B] hover:bg-neutral-50 active:bg-neutral-100 transition-colors"
              onClick={() => scrollToSection('equipo')}
            >
              Nuestro equipo
            </button>

            <button
              type="button"
              className="cursor-pointer min-h-[54px] w-full flex items-center px-3 py-3.5 text-left text-base sm:text-lg font-extrabold text-[#1D1D1B] hover:bg-neutral-50 active:bg-neutral-100 transition-colors"
              onClick={() => scrollToSection('contacto')}
            >
              Contacto y horario
            </button>

            <a
              href="https://audiologiareal.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer min-h-[54px] w-full flex items-center gap-2.5 px-3 py-3.5 text-left text-base sm:text-lg font-extrabold text-[#19303B] hover:bg-neutral-50 transition-colors"
            >
              <img
                src="/images/logo-red-real.png"
                alt=""
                aria-hidden="true"
                className="w-6 h-6 rounded-full object-contain shrink-0"
              />
              <span>Red R.E.A.L. (audiologiareal.com)</span>
            </a>
          </nav>

          <div className="pt-4 mt-2 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-2 gap-3 md:hidden">
            <a
              href="tel:+34968022960"
              className="cursor-pointer min-h-[54px] flex items-center justify-center gap-2.5 bg-[#1D1D1B] text-white py-3.5 px-4 rounded-xl font-extrabold text-base"
            >
              <IconPhone className="w-5 h-5 text-[#E99229] shrink-0" aria-hidden="true" />
              <span className="tabular-nums">968 02 29 60</span>
            </a>

            <a
              href="https://wa.me/34611085841"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer min-h-[54px] flex items-center justify-center gap-2.5 bg-[#065F46] text-white py-3.5 px-4 rounded-xl font-extrabold text-base"
            >
              <IconWhatsApp className="w-5 h-5 text-white shrink-0" aria-hidden="true" />
              <span className="tabular-nums">WhatsApp 611 08 58 41</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
