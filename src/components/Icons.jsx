import React, { useId } from 'react';

// Icono Teléfono Fijo (andrsrxn/icons)
export function IconPhone({ className = "w-6 h-6", ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      {...props}
    >
      <g fill="none">
        <path
          fill="currentColor"
          d="M10.77 14.3L9.7 13.21c-.78-.78-1.17-1.16-1.32-1.64a2 2 0 0 1-.08-.67c.02-.5.3-.98.86-1.92c.43-.73.65-1.1.7-1.5a2 2 0 0 0 0-.54a4 4 0 0 0-.69-1.49L7.8 3.08c-.47-.8-.7-1.2-1.1-1.31s-.8.12-1.61.58l-1.14.64c-.46.26-.69.4-.93.68c-.24.3-.3.48-.4.83c-.63 1.97-1.22 6.7 4.47 12.4c5.69 5.68 10.42 5.11 12.4 4.49c.36-.12.54-.17.83-.41c.3-.24.43-.48.7-.94l.63-1.14c.46-.8.69-1.21.58-1.61s-.51-.63-1.32-1.1l-2.4-1.4c-.72-.41-1.08-.62-1.47-.68a2 2 0 0 0-.57 0c-.4.06-.75.28-1.47.7c-.93.57-1.4.85-1.9.87a2 2 0 0 1-.7-.08c-.47-.15-.85-.54-1.62-1.3"
          opacity=".2"
        />
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="m10.02 13.46l.43.43c.54.54.8.8 1.1.99a3 3 0 0 0 2.5.3c.33-.1.66-.3 1.32-.68c.33-.2.5-.3.67-.37a2 2 0 0 1 1.37 0c.18.05.35.15.69.35l1.53.9c1.16.67 1.75 1 2.01 1.53a2 2 0 0 1 .22.8c.04.59-.3 1.17-.95 2.35c-.18.31-.27.47-.46.66a2 2 0 0 1-.86.51c-1.88.64-6.7 1.38-12.5-4.43S2.03 6.18 2.67 4.3c.08-.22.11-.32.26-.54c.05-.08.19-.24.25-.31c.2-.19.35-.27.66-.45C5 2.34 5.6 2 6.18 2.04a2 2 0 0 1 .81.22c.52.27.86.85 1.53 2.01L9.4 5.8c.2.34.3.52.37.7a2 2 0 0 1 0 1.34c-.07.17-.17.35-.38.7c-.4.66-.6 1-.7 1.33a3 3 0 0 0 .32 2.47c.18.3.46.57 1 1.13"
        />
      </g>
    </svg>
  );
}

// Icono Teléfono Móvil (IconPark TwoTone)
export function IconMobile({ className = "w-6 h-6", ...props }) {
  const maskId = useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      {...props}
    >
      <defs>
        <mask id={maskId}>
          <g fill="none" stroke="#fff" strokeWidth="4">
            <rect width="26" height="40" x="11" y="4" fill="#555" rx="3" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M22 10h4m-6 28h8" />
          </g>
        </mask>
      </defs>
      <path fill="currentColor" d="M0 0h48v48H0z" mask={`url(#${maskId})`} />
    </svg>
  );
}

// Icono WhatsApp (Material Design Icons)
export function IconWhatsApp({ className = "w-6 h-6", ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      {...props}
    >
      <path
        fill="currentColor"
        d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91c0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23c-1.48 0-2.93-.39-4.19-1.15l-.3-.17l-3.12.82l.83-3.04l-.2-.32a8.2 8.2 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31c-.22.25-.87.86-.87 2.07c0 1.22.89 2.39 1 2.56c.14.17 1.76 2.67 4.25 3.73c.59.27 1.05.42 1.41.53c.59.19 1.13.16 1.56.1c.48-.07 1.46-.6 1.67-1.18s.21-1.07.15-1.18c-.07-.1-.23-.16-.48-.27c-.25-.14-1.47-.74-1.69-.82c-.23-.08-.37-.12-.56.12c-.16.25-.64.81-.78.97c-.15.17-.29.19-.53.07c-.26-.13-1.06-.39-2-1.23c-.74-.66-1.23-1.47-1.38-1.72c-.12-.24-.01-.39.11-.5c.11-.11.27-.29.37-.44c.13-.14.17-.25.25-.41c.08-.17.04-.31-.02-.43c-.06-.11-.56-1.35-.77-1.84c-.2-.48-.4-.42-.56-.43c-.14 0-.3-.01-.47-.01"
      />
    </svg>
  );
}

// Icono Venir Acompañado / Familiares (andrsrxn/icons)
export function IconAcompanado({ className = "w-6 h-6", ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      {...props}
    >
      <g fill="none">
        <path
          fill="currentColor"
          d="M14.93 18.87h7c-.79-4.54-3.38-7.93-7.35-7.93c-1.42.13-1.36.93-2.67 2.67c-.71.7-1.75 1.39-.62 1.97a12 12 0 0 1 3.64 3.29"
          opacity=".2"
        />
        <path
          fill="currentColor"
          d="M20.02 6.7a4.88 4.88 0 0 1-5.97 4.74c0-1.95-2.32-4.98-2.32-4.98s-1.45-.22-1.42-.44a4.88 4.88 0 0 1 9.7.67"
          opacity=".2"
        />
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M10.47 5.62a4.6 4.6 0 0 1 4.67-3.8a4.88 4.88 0 1 1-1.39 9.54"
        />
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M13.82 10.28a4.8 4.8 0 1 0-9.61 0a4.8 4.8 0 0 0 9.6 0"
        />
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M1.91 22.18a7.1 7.1 0 0 1 14.2 0m6.16-3.51a7.1 7.1 0 0 0-7.1-7.1c-.63 0-1 .06-1.57.2"
        />
      </g>
    </svg>
  );
}

// Icono Check / Verificado (Ant Design Check Circle)
export function IconCheck({ className = "w-6 h-6", ...props }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 1024 1024" 
      className={className} 
      fill="currentColor"
      {...props}
    >
      <path 
        fill="currentColor" 
        d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448s448-200.6 448-448S759.4 64 512 64m0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372s372 166.6 372 372s-166.6 372-372 372"
      />
      <path 
        fill="currentColor" 
        fillOpacity=".15" 
        d="M512 140c-205.4 0-372 166.6-372 372s166.6 372 372 372s372-166.6 372-372s-166.6-372-372-372m193.4 225.7l-210.6 292a31.8 31.8 0 0 1-51.7 0L318.5 484.9c-3.8-5.3 0-12.7 6.5-12.7h46.9c10.3 0 19.9 5 25.9 13.3l71.2 98.8l157.2-218c6-8.4 15.7-13.3 25.9-13.3H699c6.5 0 10.3 7.4 6.4 12.7"
      />
      <path 
        fill="currentColor" 
        d="M699 353h-46.9c-10.2 0-19.9 4.9-25.9 13.3L469 584.3l-71.2-98.8c-6-8.3-15.6-13.3-25.9-13.3H325c-6.5 0-10.3 7.4-6.5 12.7l124.6 172.8a31.8 31.8 0 0 0 51.7 0l210.6-292c3.9-5.3.1-12.7-6.4-12.7"
      />
    </svg>
  );
}

// Icono Exploración Audiológica (Kubai Two-tone)
export function IconExploracionAudiologica({ className = "w-6 h-6", ...props }) {
  const maskInnerId = useId();
  const maskOuterId = useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      {...props}
    >
      <g fill="none">
        <defs>
          <mask id={maskInnerId} width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse">
            <rect width="20" height="20" x="-2" y="-2" fill="#fff" />
            <path
              fill="#000"
              stroke="#000"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 6.75A5.75 5.75 0 1 1 12.5 6.75A5.75 5.75 0 1 1 1 6.75Z"
            />
          </mask>
          <mask id={maskOuterId} width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse">
            <rect width="20" height="20" x="-2" y="-2" fill="#fff" />
            <path
              fill="#000"
              d="M1 6.75A5.75 5.75 0 1 1 12.5 6.75A5.75 5.75 0 1 1 1 6.75Z"
            />
          </mask>
        </defs>
        <g mask={`url(#${maskOuterId})`}>
          <g mask={`url(#${maskInnerId})`}>
            <path
              fill="currentColor"
              d="M10.379 10.379C10.867 9.891 11.658 9.891 12.146 10.379L14.621 12.854C15.109 13.342 15.109 14.133 14.621 14.621L14.621 14.621C14.133 15.109 13.342 15.109 12.854 14.621L10.379 12.146C9.891 11.658 9.891 10.867 10.379 10.379Z"
            />
          </g>
        </g>
        <path
          fill="currentColor"
          d="M1 6.75A5.75 5.75 0 1 1 12.5 6.75A5.75 5.75 0 1 1 1 6.75Z"
          opacity=".4"
        />
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.25"
          d="M4 7A3 3 0 0 1 7 4"
        />
      </g>
    </svg>
  );
}

// Icono Ayudas para la TV (Solar TV / Wireless Audio)
export function IconTV({ className = "w-6 h-6", ...props }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      className={className} 
      fill="currentColor"
      {...props}
    >
      <path 
        fill="currentColor" 
        d="M14 4h-4C6.229 4 4.343 4 3.172 5.172S2 8.229 2 12s0 5.657 1.172 6.828S6.229 20 10 20h4c3.771 0 5.657 0 6.828-1.172S22 15.771 22 12s0-5.657-1.172-6.828S17.771 4 14 4" 
        opacity=".5"
      />
      <path 
        fill="currentColor" 
        d="M2.75 9.5a.75.75 0 0 0 0 1.5A8.25 8.25 0 0 1 11 19.25a.75.75 0 0 0 1.5 0A9.75 9.75 0 0 0 2.75 9.5"
      />
      <path 
        fill="currentColor" 
        d="M2.75 12.5a.75.75 0 0 0 0 1.5C5.65 14 8 16.35 8 19.25a.75.75 0 0 0 1.5 0a6.75 6.75 0 0 0-6.75-6.75"
      />
      <path 
        fill="currentColor" 
        d="M2.75 15.5a.75.75 0 0 0 0 1.5A2.25 2.25 0 0 1 5 19.25a.75.75 0 0 0 1.5 0a3.75 3.75 0 0 0-3.75-3.75"
      />
    </svg>
  );
}

// Icono Tapones a Medida (Fluent UI Ear Protection / Plugs)
export function IconTapones({ className = "w-6 h-6", ...props }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      className={className} 
      fill="currentColor"
      {...props}
    >
      <path 
        fill="currentColor" 
        d="M10.11 17.24a7 7 0 0 0 3.414 4.837l-2.473.82a2 2 0 0 1-2.322-.831l-.431-.684a2 2 0 0 1 .224-2.424zM17 10a6 6 0 1 1 0 12a6 6 0 0 1 0-12M7 1q.32 0 .634.033l-.351.115c-.387.107-.8.292-1.184.537C3.995 3.03 3.367 5.82 4.7 7.92c1.335 2.102 4.126 2.711 6.233 1.365c.344-.22.655-.484.933-.783l1.128-1.21A6 6 0 1 1 7 1m5.797.648l.107.13l.091.133l.648 1.02a2 2 0 0 1-.114 2.307l-.11.129l-2.289 2.457c-.213.23-.458.441-.737.62c-1.641 1.048-3.812.575-4.85-1.059c-1.036-1.633-.546-3.808 1.095-4.858a3.6 3.6 0 0 1 .958-.429l3.085-1.015a2 2 0 0 1 2.116.565M10.35 3.06a.75.75 0 0 0-.26.944l.054.097l.261.39l.069.087a.75.75 0 0 0 1.233-.825l-.055-.097l-.261-.39l-.069-.087a.75.75 0 0 0-.972-.119"
      />
    </svg>
  );
}

// Icono Audífonos para Cada Pérdida (Material Symbols Hearing Aid / Ear)
export function IconAudifonos({ className = "w-6 h-6", ...props }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      className={className} 
      fill="currentColor"
      {...props}
    >
      <path 
        fill="currentColor" 
        d="M7 22q1.425 0 2.5-.85t1.55-2.25q.425-1.25.913-1.85t1.612-1.4q1.675-1.2 2.55-2.988T17 9q0-2.95-2.025-4.975T10 2Q7.35 2 5.438 3.638T3.1 7.8q-.075.425.163.75t.662.4t.75-.162t.4-.663q.3-1.8 1.675-2.962T10 4q2.125 0 3.563 1.438T15 9q0 1.475-.7 2.838T12.325 14.1q-1.2.85-1.912 1.638t-1.138 2.137q-.275.875-.837 1.5T7 20q-.8 0-1.4-.587T5 18q0-.65.125-1.287t.4-1.163l.8.625q.35.275.8.2T7.8 15.9l1.925-3.4q1.525.125 2.65-.913T13.5 9q0-1.45-1.025-2.475T10 5.5q-1.625 0-2.662 1.225t-.788 2.8l-3.225 2.8q-.35.3-.325.763t.375.762l.55.45q-.5.8-.712 1.762T3 18q0 1.65 1.175 2.825T7 22M19 9q0 1.55-.513 2.975T17.026 14.6q-.275.35-.262.763t.312.687q.3.3.713.275t.687-.35q1.225-1.5 1.875-3.287T21 9q0-1.95-.65-3.75t-1.875-3.3q-.275-.325-.687-.337t-.713.287t-.312.713t.262.762q.95 1.2 1.463 2.625T19 9"
      />
    </svg>
  );
}

// Icono Lunes a Jueves Abierto / Calendario Horario (Solar Calendar)
export function IconCalendar({ className = "w-6 h-6", ...props }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      className={className} 
      fill="currentColor"
      {...props}
    >
      <path 
        fill="currentColor" 
        d="M6.94 2c.416 0 .753.324.753.724v1.46c.668-.012 1.417-.012 2.26-.012h4.015c.842 0 1.591 0 2.259.013v-1.46c0-.4.337-.725.753-.725s.753.324.753.724V4.25c1.445.111 2.394.384 3.09 1.055c.698.67.982 1.582 1.097 2.972L22 9H2v-.724c.116-1.39.4-2.302 1.097-2.972s1.645-.944 3.09-1.055V2.724c0-.4.337-.724.753-.724"
      />
      <path 
        fill="currentColor" 
        d="M22 14v-2c0-.839-.004-2.335-.017-3H2.01c-.013.665-.01 2.161-.01 3v2c0 3.771 0 5.657 1.172 6.828S6.228 22 10 22h4c3.77 0 5.656 0 6.828-1.172S22 17.772 22 14" 
        opacity=".5"
      />
      <path 
        fill="currentColor" 
        d="M18 17a1 1 0 1 1-2 0a1 1 0 0 1 2 0m0-4a1 1 0 1 1-2 0a1 1 0 0 1 2 0m-5 4a1 1 0 1 1-2 0a1 1 0 0 1 2 0m0-4a1 1 0 1 1-2 0a1 1 0 0 1 2 0m-5 4a1 1 0 1 1-2 0a1 1 0 0 1 2 0m0-4a1 1 0 1 1-2 0a1 1 0 0 1 2 0"
      />
    </svg>
  );
}

// Icono Miembros Red R.E.A.L. (Streamline Global Network)
export function IconRedReal({ className = "w-6 h-6", ...props }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      className={className} 
      fill="currentColor"
      {...props}
    >
      <path 
        fill="currentColor" 
        d="M9.76 11.25h4.48A15.4 15.4 0 0 0 12.45 5h-.9a15.4 15.4 0 0 0-1.79 6.25m-1.49 0a16.6 16.6 0 0 1 1.44-5.87A7 7 0 0 0 5 11.25Zm7.46 0H19a7 7 0 0 0-4.67-5.87a16.6 16.6 0 0 1 1.4 5.87m0 1.5a16.6 16.6 0 0 1-1.44 5.87A7 7 0 0 0 19 12.75Zm-7.46 0H5a7 7 0 0 0 4.67 5.87a16.6 16.6 0 0 1-1.4-5.87m5.97 0H9.76A15.5 15.5 0 0 0 11.55 19h.9a15.4 15.4 0 0 0 1.79-6.25M12 0a1.5 1.5 0 1 0 1.5 1.5A1.5 1.5 0 0 0 12 0m0 21a1.5 1.5 0 1 0 1.5 1.5A1.5 1.5 0 0 0 12 21m8.49-17.49a1.51 1.51 0 1 0 0 2.13a1.52 1.52 0 0 0 0-2.13M5.64 18.36a1.51 1.51 0 1 0 0 2.13a1.52 1.52 0 0 0 0-2.13M24 12a1.5 1.5 0 1 0-1.5 1.5A1.5 1.5 0 0 0 24 12M3 12a1.5 1.5 0 1 0-1.5 1.5A1.5 1.5 0 0 0 3 12m17.49 8.49a1.51 1.51 0 1 0-2.13 0a1.52 1.52 0 0 0 2.13 0M5.64 5.64a1.51 1.51 0 1 0-2.13 0a1.52 1.52 0 0 0 2.13 0"
      />
    </svg>
  );
}

// Icono Estrella (Solar by 480 Design)
export function IconStar({ className = "w-6 h-6", ...props }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      className={className} 
      fill="currentColor"
      {...props}
    >
      <path 
        fill="currentColor" 
        d="M15.252 10.689c-.987-1.18-1.48-1.77-2.048-1.68c-.567.091-.832.803-1.362 2.227l-.138.368c-.15.405-.226.607-.373.756c-.146.149-.348.228-.75.386l-.367.143c-1.417.555-2.126.833-2.207 1.4s.52 1.049 1.721 2.011l.31.25c.342.273.513.41.611.597c.1.187.115.404.146.837l.029.394c.11 1.523.166 2.285.683 2.545s1.154-.155 2.427-.983l.329-.215c.362-.235.543-.353.75-.387c.208-.033.42.022.841.132l.385.1c1.485.386 2.228.58 2.629.173s.193-1.144-.221-2.62l-.108-.38c-.117-.42-.176-.63-.147-.837c.03-.208.145-.39.374-.756l.21-.332c.807-1.285 1.21-1.927.94-2.438c-.269-.511-1.033-.553-2.562-.635l-.396-.022c-.434-.023-.652-.035-.841-.13c-.19-.095-.33-.263-.61-.599z"
      />
      <path 
        fill="currentColor" 
        d="M10.331 4.252c1.316-1.574 1.974-2.361 2.73-2.24s1.11 1.07 1.817 2.969l.183.491c.201.54.302.81.497 1.008c.196.199.464.304 1.001.514l.489.192c1.89.74 2.835 1.11 2.942 1.866c.108.757-.693 1.398-2.294 2.682l-.414.332c-.455.365-.683.547-.815.797s-.152.538-.194 1.115l-.038.526c-.148 2.031-.222 3.047-.911 3.393c-.69.347-1.538-.206-3.236-1.311l-.439-.286c-.482-.314-.723-.47-1-.515s-.558.028-1.121.175l-.513.133c-1.98.516-2.971.773-3.505.231s-.258-1.526.295-3.492l.142-.509c.157-.559.236-.838.197-1.115c-.04-.277-.193-.52-.499-1.008l-.278-.443C4.29 8.044 3.752 7.187 4.11 6.507c.36-.682 1.379-.737 3.418-.848l.527-.028c.58-.031.869-.047 1.122-.174c.252-.127.439-.35.813-.798z" 
        opacity=".5"
      />
    </svg>
  );
}
