import React, { useState } from 'react';
import {
  IconPhone,
  IconMobile,
  IconWhatsApp,
  IconAcompanado,
  IconCheck,
  IconExploracionAudiologica,
  IconAudifonos,
  IconTapones,
  IconTV,
  IconCalendar,
  IconStar
} from '../components/Icons';
import GoogleReviews from '../components/Reviews';
import BrochureModal from '../components/BrochureModal';

function Home() {
  const [copiedPhone, setCopiedPhone] = useState(null);
  const [brochureOpen, setBrochureOpen] = useState(false);

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedPhone(label);
    setTimeout(() => setCopiedPhone(null), 3000);
  };

  return (
    <div className="bg-white text-slate-900 selection:bg-slate-200 selection:text-[#1D1D1B]">
      {/* ============================================================
          1. PORTADA PRINCIPAL (HERO)
      ============================================================ */}
      <section aria-labelledby="hero-heading" className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h1
              id="hero-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1D1D1B] leading-[1.15] tracking-tight text-balance"
            >
              Centro auditivo en Las Torres de Cotillas, <span className="text-[#C2410C]">tu audición en las mejores manos</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-800 leading-relaxed max-w-xl font-medium">
              En <strong>AudioMurcia</strong> te atendemos personalmente y sin prisas. Hacemos <strong>revisiones auditivas completas</strong> y adaptamos <strong>audífonos recargables Phonak</strong> con <strong>30 días de prueba en tu casa</strong> antes de decidir.
            </p>

            <div className="space-y-3 pt-1">
              <p className="text-sm font-bold text-slate-800">
                Pide cita previa llamándonos directamente:
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="tel:+34968022960"
                  className="cursor-pointer min-h-[54px] inline-flex items-center justify-center gap-2.5 bg-[#1D1D1B] hover:bg-neutral-800 text-white font-extrabold text-base sm:text-lg px-7 py-3.5 rounded-xl transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1B]"
                  aria-label="Llamar al teléfono fijo 968 02 29 60"
                >
                  <IconPhone className="w-5 h-5 text-[#E99229] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Llamar al 968 02 29 60</span>
                </a>

                <a
                  href="tel:+34611085841"
                  className="cursor-pointer min-h-[54px] inline-flex items-center justify-center gap-2 bg-[#065F46] hover:bg-[#044E39] text-white font-extrabold text-base px-6 py-3.5 rounded-xl transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46]"
                  aria-label="Llamar al móvil 611 08 58 41"
                >
                  <IconMobile className="w-5 h-5 text-white shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Móvil 611 08 58 41</span>
                </a>
              </div>
            </div>

            <ul className="pt-2 flex flex-wrap gap-y-2.5 gap-x-6 text-sm font-bold text-slate-900">
              <li className="flex items-center gap-2">
                <IconCheck className="w-4 h-4 text-[#1D1D1B] shrink-0" aria-hidden="true" />
                <span><strong>Revisión auditiva completa</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <IconCheck className="w-4 h-4 text-[#C2410C] shrink-0" aria-hidden="true" />
                <span><strong>30 días de prueba</strong> en tu día a día</span>
              </li>
              <li className="flex items-center gap-2">
                <IconAcompanado className="w-5 h-5 text-[#1D1D1B] shrink-0" aria-hidden="true" />
                <span><strong>Puedes venir con acompañante</strong></span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-md">
              <div className="rounded-2xl overflow-hidden border border-slate-300 aspect-[10/9] bg-slate-100">
                <img
                  src="/images/fachada-audiomurcia.jpeg"
                  alt="Fachada del Gabinete Audiológico AudioMurcia en Avenida Reyes Católicos 27, Las Torres de Cotillas, Murcia"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>
              <figcaption className="mt-3 text-sm text-slate-800 font-semibold">
                <strong className="text-[#1D1D1B]">Gabinete Audiológico AudioMurcia</strong> en Avenida Reyes Católicos, 27, Las Torres de Cotillas.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. SERVICIOS AUDIOLÓGICOS
          Textos directos y escaneables
      ============================================================ */}
      <section id="servicios" aria-labelledby="servicios-heading" className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-slate-200">
        <h2
          id="servicios-heading"
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1D1D1B] tracking-tight leading-tight mb-10 text-balance"
        >
          Del test auditivo a la solución definitiva
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="border-t-2 border-[#1D1D1B] pt-5 space-y-2.5">
            <IconExploracionAudiologica className="w-7 h-7 text-[#C2410C]" aria-hidden="true" />
            <h3 className="text-lg sm:text-xl font-extrabold text-[#1D1D1B]">
              Exploración audiológica
            </h3>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
              <strong>Pruebas indoloras</strong> explicadas con calma en consulta.
            </p>
          </div>

          <div className="border-t-2 border-[#C2410C] pt-5 space-y-2.5">
            <IconAudifonos className="w-7 h-7 text-[#1D1D1B]" aria-hidden="true" />
            <h3 className="text-lg sm:text-xl font-extrabold text-[#1D1D1B]">
              Audífonos Phonak
            </h3>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
              Ajuste a medida y <strong>30 días de prueba en casa</strong>.
            </p>
          </div>

          <div className="border-t-2 border-[#1D1D1B] pt-5 space-y-2.5">
            <IconTapones className="w-7 h-7 text-[#C2410C]" aria-hidden="true" />
            <h3 className="text-lg sm:text-xl font-extrabold text-[#1D1D1B]">
              Tapones a medida
            </h3>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
              <strong>Moldes personalizados</strong> para agua y descanso.
            </p>
          </div>

          <div className="border-t-2 border-[#1D1D1B] pt-5 space-y-2.5">
            <IconTV className="w-7 h-7 text-[#C2410C]" aria-hidden="true" />
            <h3 className="text-lg sm:text-xl font-extrabold text-[#1D1D1B]">
              Ayudas para la TV
            </h3>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
              Audio del televisor <strong>directo a tus audífonos</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. ASÍ ES TU PRIMERA VISITA
          Línea de tiempo limpia sin barras de carga ni numeraciones
      ============================================================ */}
      <section id="primera-visita" aria-labelledby="visita-heading" className="bg-slate-50 border-y border-slate-200 py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2
            id="visita-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1D1D1B] tracking-tight leading-tight mb-10 text-balance"
          >
            Así es tu primera visita
          </h2>

          {/* Línea de tiempo horizontal limpia conectada por una línea continua */}
          <div className="relative">
            <div className="hidden lg:block absolute top-2.5 left-0 right-0 h-px bg-slate-300" aria-hidden="true"></div>

            <ol className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 relative">
              <li className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-white border-2 border-[#1D1D1B] shrink-0" aria-hidden="true"></span>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600 lg:hidden">Primero</span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#1D1D1B] pt-2">
                  Te escuchamos con calma
                </h3>
                <p className="text-sm text-slate-800 leading-relaxed font-medium">
                  Hablamos sobre cómo oyes en comidas familiares, en la calle o con la televisión.
                </p>
              </li>

              <li className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-white border-2 border-[#1D1D1B] shrink-0" aria-hidden="true"></span>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600 lg:hidden">Después</span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#1D1D1B] pt-2">
                  Medimos tu audición
                </h3>
                <p className="text-sm text-slate-800 leading-relaxed font-medium">
                  Hacemos una <strong>otoscopia y audiometría indolora</strong> y te explicamos el resultado con claridad.
                </p>
              </li>

              <li className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#C2410C] border-2 border-[#C2410C] shrink-0" aria-hidden="true"></span>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#C2410C] lg:hidden">En tu hogar</span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#1D1D1B] pt-2">
                  Adaptamos y acompañamos
                </h3>
                <p className="text-sm text-slate-800 leading-relaxed font-medium">
                  Ajustamos el audífono para <strong className="text-[#C2410C]">probarlo en tu día a día antes de decidir</strong> durante 30 días.
                </p>
              </li>
            </ol>
          </div>

          <div className="mt-10 bg-white border-2 border-[#1D1D1B]/20 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
            <span className="w-11 h-11 rounded-xl bg-[#1D1D1B] text-[#E99229] flex items-center justify-center shrink-0" aria-hidden="true">
              <IconAcompanado className="w-6 h-6 text-[#E99229]" />
            </span>
            <div>
              <p className="text-base sm:text-lg font-extrabold text-[#1D1D1B]">
                Puedes venir acompañado de tus familiares
              </p>
              <p className="text-sm sm:text-base text-slate-800 font-medium mt-0.5">
                Las decisiones sobre tu audición se toman mejor juntos. <strong>Ven con quien quieras</strong> a cualquier revisión o ajuste.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. AUDÍFONOS PHONAK AUDÉO E (TECNOLOGÍA EON)
          Fotografías oficiales con textos mínimos y claros
      ============================================================ */}
      <section id="audifonos" aria-labelledby="audifonos-heading" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18">
        <h2
          id="audifonos-heading"
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1D1D1B] tracking-tight leading-tight mb-10 text-balance"
        >
          Audífonos Phonak Audéo E con tecnología EON
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-square bg-[#1D1D1B]">
              <img
                src="/images/phonak-audeo-e-eon.jpg?v=2"
                alt="Audífono recargable Phonak Audéo E con tecnología EON"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#C2410C]">
              <IconStar className="w-4 h-4 text-[#C2410C] shrink-0" aria-hidden="true" />
              <span>Claridad de voz incluso con ruido de fondo</span>
            </div>

            <p className="text-base sm:text-lg text-slate-800 leading-relaxed font-medium">
              <strong>Phonak Audéo E</strong> separa la voz del ruido ambiente en restaurantes, comidas familiares y televisión, sin pilas pequeñas que cambiar.
            </p>

            <ul className="space-y-3 text-sm sm:text-base font-bold text-slate-900">
              <li className="flex items-start gap-2.5">
                <IconCheck className="w-5 h-5 text-[#1D1D1B] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong>Recargable para todo el día</strong> en su estuche portátil.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <IconCheck className="w-5 h-5 text-[#1D1D1B] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong>Bluetooth directo</strong> con teléfono móvil y televisor.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <IconCheck className="w-5 h-5 text-[#C2410C] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong>30 días de prueba en casa</strong> con calibración incluida.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-10 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-8">
          <figure className="space-y-3.5">
            <div className="aspect-square w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src="/images/phonak-audeo-e-cargador-chargergo.jpg?v=2"
                alt="Audífonos Phonak Audéo E en el estuche cargador ChargerGO con cúpulas EasyGuard"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="space-y-1.5">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#1D1D1B]">
                Estuche ChargerGO y EasyGuard
              </h3>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                Carga nocturna con marcas <strong>azul izquierdo y rojo derecho</strong> y protección frente al cerumen.
              </p>
            </figcaption>
          </figure>

          <figure className="space-y-3.5">
            <div className="aspect-square w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src="/images/phonak-audeo-e-tamano.jpg?v=2"
                alt="Tamaño del audífono Phonak Audéo E medido con calibre en 29 milímetros"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="space-y-1.5">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#1D1D1B]">
                Menos de 3 cm de longitud
              </h3>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                Con <strong>29 mm</strong>, resulta ligero, discreto y cómodo incluso si llevas gafas.
              </p>
            </figcaption>
          </figure>

          <figure className="space-y-3.5">
            <div className="aspect-square w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src="/images/phonak-audeo-e-colores.jpg?v=2"
                alt="Ocho tonos disponibles para los audífonos Phonak Audéo E"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="space-y-1.5">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#1D1D1B]">
                Ocho tonos discretos
              </h3>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                Acabados naturales para disimularse con tu cabello y tu piel.
              </p>
            </figcaption>
          </figure>
        </div>

        {/* Folleto oficial en PDF de novedades y modelos Phonak Audéo EON */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
            <button
              type="button"
              onClick={() => setBrochureOpen(true)}
              className="cursor-pointer w-24 sm:w-28 aspect-[210/297] rounded-lg overflow-hidden border border-slate-300 bg-white shadow-xs hover:border-[#C2410C] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1B]"
              aria-label="Abrir vista previa del folleto oficial Phonak Audéo EON"
            >
              <img
                src="/images/folleto-phonak-audeo-eon-p1.png"
                alt="Portada del folleto oficial de novedades de Phonak Audéo EON"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
            </button>

            <div className="space-y-2 max-w-xl">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#1D1D1B]">
                Folleto oficial de novedades Phonak Audéo EON
              </h3>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                Consulta en detalle las prestaciones de la gama: <strong>chip HYPERSONIC</strong>, <strong>Claridad del Habla Spheric 3.0</strong>, reducción de viento <strong>WindBlock 2.0</strong> y <strong>Auracast</strong>.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setBrochureOpen(true)}
              className="cursor-pointer min-h-[48px] inline-flex items-center justify-center bg-[#1D1D1B] hover:bg-neutral-800 text-white font-extrabold text-sm sm:text-base px-5 py-3 rounded-xl transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1B]"
            >
              Ver folleto
            </button>

            <a
              href="/documentos/folleto-phonak-audeo-eon.pdf"
              download="Folleto-Phonak-Audeo-EON-AudioMurcia.pdf"
              className="cursor-pointer min-h-[48px] inline-flex items-center justify-center border-2 border-[#1D1D1B] text-[#1D1D1B] hover:bg-[#1D1D1B] hover:text-white font-extrabold text-sm sm:text-base px-5 py-3 rounded-xl transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1B]"
            >
              Descargar PDF
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. EQUIPO Y RED R.E.A.L.
      ============================================================ */}
      <section id="equipo" aria-labelledby="equipo-heading" className="bg-slate-50 border-t border-slate-200 py-14 sm:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2
            id="equipo-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1D1D1B] tracking-tight leading-tight mb-10 text-balance"
          >
            Sin prisas, con todo el tiempo que necesites
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 mb-12">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <img
                src="/images/belen-chacon.jpeg"
                alt="Belén Chacón, audióloga y audioprotesista titular en AudioMurcia"
                className="w-44 h-48 sm:w-48 sm:h-52 rounded-2xl object-cover object-top border border-slate-300 shrink-0"
                loading="lazy"
              />
              <div className="text-center sm:text-left space-y-2 pt-1">
                <h3 className="text-2xl font-extrabold text-[#1D1D1B]">Belén Chacón</h3>
                <p className="text-sm font-bold text-[#C2410C]">Audióloga y audioprotesista titular</p>
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                  Te acompaña en cada revisión y ajuste con <strong>trato cercano y explicaciones claras</strong>.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <img
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80"
                alt="Francisco Gambín, audiólogo clínico en AudioMurcia"
                referrerPolicy="no-referrer"
                className="w-44 h-48 sm:w-48 sm:h-52 rounded-2xl object-cover object-top border border-slate-300 shrink-0"
                loading="lazy"
              />
              <div className="text-center sm:text-left space-y-2 pt-1">
                <h3 className="text-2xl font-extrabold text-[#1D1D1B]">Francisco Gambín</h3>
                <p className="text-sm font-bold text-[#1D1D1B]">Audiólogo clínico especialista en calibración</p>
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                  Encargado del <strong>ajuste acústico preciso</strong> para un sonido cómodo y natural.
                </p>
              </div>
            </div>
          </div>

          {/* Bloque Audiología Independiente (Red R.E.A.L.) en #19303B y #ADD4BB */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#19303B] text-white flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left max-w-2xl">
              <img
                src="/images/logo-red-real.png"
                alt="Logotipo oficial de R.E.A.L., Red Española de Audiólogos Libres, Audiología Independiente"
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-contain shrink-0"
                loading="lazy"
              />
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#ADD4BB]">
                  Audiología independiente (Red R.E.A.L.)
                </h3>
                <p className="text-sm sm:text-base text-[#ADD4BB] font-medium leading-relaxed">
                  <strong>No somos franquicia</strong>: pertenecemos a la Red Española de Audiólogos Libres para asesorarte pensando solo en tu salud auditiva.
                </p>
              </div>
            </div>

            <a
              href="https://audiologiareal.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer min-h-[48px] inline-flex items-center justify-center bg-[#ADD4BB] hover:bg-[#c2e4cd] text-[#19303B] font-extrabold text-sm sm:text-base px-6 py-3 rounded-xl transition-colors whitespace-nowrap shrink-0"
              title="Abrir la web oficial de la Red R.E.A.L."
            >
              Visitar audiologiareal.com
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================
          6. RESEÑAS DE GOOGLE
          Widget oficial conectado con las opiniones de Google de AudioMurcia
      ============================================================ */}
      <section id="opiniones" aria-labelledby="opiniones-heading" className="bg-white border-t border-slate-200 py-14 sm:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2
                id="opiniones-heading"
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1D1D1B] tracking-tight leading-tight text-balance"
              >
                Opiniones de nuestros pacientes en Google
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-800 font-medium">
                Valoraciones verificadas de quienes confían su audición a nuestro gabinete en Las Torres de Cotillas.
              </p>
            </div>

            <a
              href="https://www.google.com/maps/place/Centro+Auditivo+AudioMurcia/@38.0256551,-1.2456986,17z/data=!4m8!3m7!1s0xd647f1adadfc151:0xc77e90d9bbefdb78!8m2!3d38.0256551!4d-1.2431237!9m1!1b1!16s%2Fg%2F11c5r_w804"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer min-h-[46px] inline-flex items-center justify-center border-2 border-[#1D1D1B] text-[#1D1D1B] hover:bg-[#1D1D1B] hover:text-white font-extrabold text-sm px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              Ver reseñas en Google
            </a>
          </div>

          <GoogleReviews />
        </div>
      </section>

      {/* ============================================================
          7. CONTACTO DIRECTO POR TELÉFONO
      ============================================================ */}
      <section id="contacto" aria-labelledby="contacto-heading" className="bg-[#1D1D1B] text-white py-14 sm:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10 space-y-3">
            <h2
              id="contacto-heading"
              className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance"
            >
              Llámanos para concertar tu cita
            </h2>
            <p className="flex items-start sm:items-center gap-2.5 text-sm sm:text-base text-neutral-100 font-bold">
              <IconCalendar className="w-5 h-5 text-[#E99229] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
              <span>
                <strong className="text-[#E99229]">Lunes a jueves</strong>, de 9:30 a 13:30 y de 16:30 a 19:30. Viernes a domingo cerrado.
              </span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 pt-8 border-t border-neutral-700">
            <div className="space-y-4">
              <p className="text-sm font-bold text-[#E99229]">Teléfono fijo del gabinete</p>
              <a
                href="tel:+34968022960"
                className="inline-flex items-center gap-3 text-3xl sm:text-4xl font-extrabold text-white hover:text-[#E99229] transition-colors tabular-nums"
                aria-label="Llamar al teléfono fijo 968 02 29 60"
              >
                <IconPhone className="w-7 h-7 text-[#E99229] shrink-0" aria-hidden="true" />
                <span>968 02 29 60</span>
              </a>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => handleCopy('968022960', 'fijo')}
                  className="cursor-pointer min-h-[44px] px-4 py-2 rounded-xl border border-neutral-500 text-neutral-100 hover:bg-neutral-800 text-sm font-bold transition-colors"
                >
                  {copiedPhone === 'fijo' ? 'Número copiado' : 'Copiar teléfono fijo'}
                </button>
              </div>
            </div>

            <div className="space-y-4 md:border-l md:border-neutral-700 md:pl-12">
              <p className="text-sm font-bold text-emerald-300">Móvil y WhatsApp</p>
              <a
                href="tel:+34611085841"
                className="inline-flex items-center gap-3 text-3xl sm:text-4xl font-extrabold text-white hover:text-emerald-300 transition-colors tabular-nums"
                aria-label="Llamar al móvil 611 08 58 41"
              >
                <IconMobile className="w-7 h-7 text-emerald-300 shrink-0" aria-hidden="true" />
                <span>611 08 58 41</span>
              </a>
              <div className="pt-1">
                <a
                  href="https://wa.me/34611085841"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#065F46] hover:bg-[#044E39] text-white font-extrabold text-sm sm:text-base px-5 py-2.5 rounded-xl transition-colors"
                >
                  <IconWhatsApp className="w-5 h-5 text-white shrink-0" aria-hidden="true" />
                  <span>Escribir por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Barra inferior rápida solo en móvil */}
      <aside aria-label="Contacto rápido" className="sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t-2 border-neutral-300 p-2.5 flex gap-2 shadow-lg">
        <a
          href="tel:+34968022960"
          className="cursor-pointer min-h-[46px] flex-1 flex items-center justify-center gap-2 bg-[#1D1D1B] text-white font-extrabold text-sm py-2.5 rounded-xl"
        >
          <IconPhone className="w-4 h-4 text-[#E99229] shrink-0" aria-hidden="true" />
          <span>Llamar</span>
        </a>
        <a
          href="https://wa.me/34611085841"
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-pointer min-h-[46px] flex-1 flex items-center justify-center gap-2 bg-[#065F46] text-white font-extrabold text-sm py-2.5 rounded-xl"
        >
          <IconWhatsApp className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </aside>
      <BrochureModal isOpen={brochureOpen} onClose={() => setBrochureOpen(false)} />
    </div>
  );
}

export default Home;