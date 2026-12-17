import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-[#1D1D1B] text-neutral-100 border-t border-neutral-800 pt-12 pb-24 sm:pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pb-10 border-b border-neutral-800">
          {/* Información del gabinete y acreditación */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <img
                src="/images/isotipo-audiomurcia-blanco.png"
                alt="Logotipo de AudioMurcia"
                className="h-10 w-auto object-contain shrink-0"
                loading="lazy"
              />
              <div>
                <p className="text-xl font-extrabold tracking-tight text-white leading-none">
                  Audio<span className="text-[#E99229]">Murcia</span>
                </p>
                <p className="text-xs sm:text-sm text-neutral-300 font-medium mt-1">
                  Centro Auditivo en Las Torres de Cotillas, Murcia
                </p>
              </div>
            </div>

            <address className="not-italic text-sm text-neutral-200 space-y-1.5 font-medium">
              <p className="font-bold text-white">Avenida Reyes Católicos, 27</p>
              <p>30565 Las Torres de Cotillas, Murcia</p>
              <p className="pt-1">
                Lunes a jueves, de 9:30 a 13:30 y de 16:30 a 19:30. Viernes a domingo cerrado.
              </p>
              <p className="pt-1">
                <a
                  href="mailto:audiomurcia@gmail.com"
                  className="text-white font-bold underline decoration-[#E99229] decoration-2 underline-offset-4 hover:text-[#E99229] transition-colors"
                >
                  audiomurcia@gmail.com
                </a>
              </p>
            </address>

            <a
              href="https://audiologiareal.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer inline-flex items-center gap-3 text-sm font-extrabold text-[#ADD4BB] hover:underline"
            >
              <img
                src="/images/logo-red-real.png"
                alt="Logotipo de la Red R.E.A.L."
                className="w-10 h-10 rounded-full object-contain shrink-0"
                loading="lazy"
              />
              <span>Miembros de la Red R.E.A.L. (audiologiareal.com)</span>
            </a>
          </div>

          {/* Mapa interactivo de Google Maps del Centro Auditivo AudioMurcia */}
          <div className="lg:col-span-7">
            <div className="w-full overflow-hidden rounded-2xl border border-neutral-700 bg-neutral-900">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3376.1831052144926!2d-1.2456986241047132!3d38.02565507192342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd647f1adadfc151%3A0xc77e90d9bbefdb78!2sCentro%20Auditivo%20AudioMurcia!5e1!3m2!1sen!2ses!4v1797508892853!5m2!1sen!2ses"
                title="Mapa de ubicación del Centro Auditivo AudioMurcia en Las Torres de Cotillas"
                className="w-full h-64 sm:h-72 border-0 block"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-neutral-300 font-medium gap-4">
          <p>© {new Date().getFullYear()} Centro Auditivo AudioMurcia.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-bold">
            <Link to="/aviso-legal" className="hover:text-white hover:underline py-1 rounded">
              Aviso Legal
            </Link>
            <Link to="/aviso-legal#privacidad" className="hover:text-white hover:underline py-1 rounded">
              Política de Privacidad
            </Link>
            <Link to="/aviso-legal#cookies" className="hover:text-white hover:underline py-1 rounded">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
