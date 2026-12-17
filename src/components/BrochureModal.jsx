import React, { useEffect } from 'react';

const PDF_URL = '/documentos/folleto-phonak-audeo-eon.pdf';
const PDF_FILENAME = 'Folleto-Phonak-Audeo-EON-AudioMurcia.pdf';

function BrochureModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="folleto-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl border border-neutral-300"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="bg-[#1D1D1B] text-white px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div>
            <h3 id="folleto-modal-title" className="text-base sm:text-lg font-extrabold text-white leading-snug">
              Folleto oficial Phonak Audéo EON
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300 font-medium">
              Documento informativo de prestaciones y modelos (2 páginas)
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={PDF_URL}
              download={PDF_FILENAME}
              className="cursor-pointer min-h-[44px] inline-flex items-center justify-center bg-[#E99229] hover:bg-[#d8831f] text-[#1D1D1B] font-extrabold text-sm px-4 py-2 rounded-xl transition-colors whitespace-nowrap"
            >
              Descargar PDF
            </a>

            <a
              href={PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer hidden sm:inline-flex min-h-[44px] items-center justify-center border border-neutral-500 text-white hover:bg-neutral-800 font-bold text-sm px-4 py-2 rounded-xl transition-colors whitespace-nowrap"
            >
              Abrir en pestaña nueva
            </a>

            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-extrabold text-sm px-3.5 transition-colors"
              aria-label="Cerrar folleto"
            >
              Cerrar
            </button>
          </div>
        </div>

        <div className="overflow-y-auto bg-neutral-100 p-4 sm:p-6 space-y-6">
          <figure className="bg-white rounded-xl overflow-hidden border border-neutral-300 shadow-xs">
            <img
              src="/images/folleto-phonak-audeo-eon-p1.png"
              alt="Página 1 del folleto de novedades de Phonak Audéo EON: chip HYPERSONIC, Claridad del Habla Spheric 3.0, AutoSense OS IA 8.0 y APD 4.0"
              className="w-full h-auto block"
            />
          </figure>

          <figure className="bg-white rounded-xl overflow-hidden border border-neutral-300 shadow-xs">
            <img
              src="/images/folleto-phonak-audeo-eon-p2.png"
              alt="Página 2 del folleto de novedades de Phonak Audéo EON: WindBlock 2.0, transmisión Auracast, prueba de realimentación, adaptaciones autenticadas, Tap Control y DuoPhone"
              className="w-full h-auto block"
            />
          </figure>
        </div>
      </div>
    </div>
  );
}

export default BrochureModal;
