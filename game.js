/* CÓDIGO ROJO · Brigada de Enfermería
   Juego educativo sobre riesgo eléctrico, incendio y evacuación hospitalaria. */
(() => {
'use strict';

/* ---------- Ilustraciones SVG ---------- */
const SVG = {
  hero: `<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dbeafe"/><stop offset="1" stop-color="#eff6ff"/></linearGradient></defs>
    <rect width="360" height="280" rx="22" fill="url(#sky)"/>
    <rect x="0" y="236" width="360" height="44" fill="#cbd5e1"/>
    <rect x="70" y="60" width="220" height="176" rx="6" fill="#fff" stroke="#13296b" stroke-width="4"/>
    <rect x="140" y="30" width="80" height="40" rx="6" fill="#13296b"/>
    <rect x="173" y="36" width="14" height="28" rx="2" fill="#fff"/><rect x="166" y="43" width="28" height="14" rx="2" fill="#fff"/>
    <g fill="#bfdbfe" stroke="#13296b" stroke-width="2">
      <rect x="88" y="80" width="34" height="28" rx="3"/><rect x="134" y="80" width="34" height="28" rx="3"/>
      <rect x="192" y="80" width="34" height="28" rx="3"/><rect x="238" y="80" width="34" height="28" rx="3"/>
      <rect x="88" y="124" width="34" height="28" rx="3"/><rect x="134" y="124" width="34" height="28" rx="3"/>
      <rect x="192" y="124" width="34" height="28" rx="3"/>
      <rect x="88" y="168" width="34" height="28" rx="3"/><rect x="238" y="168" width="34" height="28" rx="3"/>
    </g>
    <rect x="238" y="124" width="34" height="28" rx="3" fill="#fdba74" stroke="#13296b" stroke-width="2"/>
    <path d="M247 148c4-10 10-12 8-22 6 6 10 12 8 22z" fill="#ef4444"/><path d="M252 148c2-6 5-7 4-12 3 3 5 7 4 12z" fill="#fbbf24"/>
    <path d="M232 120c10-12 30-14 40-30" stroke="#94a3b8" stroke-width="8" fill="none" stroke-linecap="round" opacity=".5"/>
    <rect x="160" y="190" width="40" height="46" rx="3" fill="#13296b"/>
    <rect x="150" y="166" width="60" height="18" rx="3" fill="#16a34a"/>
    <text x="180" y="179" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="11" fill="#fff">SALIDA</text>
    <g transform="translate(28 176)"><circle cx="12" cy="8" r="7" fill="#e11d48"/><path d="M12 16v22M12 24l-10 8M12 24l10 4M12 38l-8 18M12 38l8 18" stroke="#e11d48" stroke-width="5" stroke-linecap="round"/></g>
    <g transform="translate(300 176)"><rect x="-6" y="18" width="40" height="22" rx="4" fill="#fff" stroke="#13296b" stroke-width="3"/><circle cx="2" cy="44" r="5" fill="#13296b"/><circle cx="26" cy="44" r="5" fill="#13296b"/><circle cx="6" cy="12" r="6" fill="#fca5a5"/></g>
  </svg>`,
  fireTriangle: `<svg viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg">
    <path d="M120 14 L226 186 H14 Z" fill="#fff7ed" stroke="#f97316" stroke-width="6" stroke-linejoin="round"/>
    <path d="M120 70c18 22 30 34 30 54a30 30 0 0 1-60 0c0-14 8-22 14-30 2 12 8 18 16 18-4-14-6-26 0-42z" fill="#ef4444"/>
    <path d="M120 108c8 10 12 16 12 24a12 12 0 0 1-24 0c0-6 4-10 6-14 1 6 3 8 6 8-1-6-2-12 0-18z" fill="#fbbf24"/>
    <text x="40" y="110" font-family="Sora,Arial" font-size="13" font-weight="700" fill="#9a3412" transform="rotate(-58 40 110)">COMBUSTIBLE</text>
    <text x="178" y="60" font-family="Sora,Arial" font-size="13" font-weight="700" fill="#9a3412" transform="rotate(58 178 60)">COMBURENTE</text>
    <text x="120" y="178" text-anchor="middle" font-family="Sora,Arial" font-size="13" font-weight="700" fill="#9a3412">CALOR</text>
  </svg>`,
  plug: `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="40" width="80" height="80" rx="14" fill="#13296b"/><rect x="100" y="62" width="40" height="10" rx="3" fill="#94a3b8"/><rect x="100" y="88" width="40" height="10" rx="3" fill="#94a3b8"/>
    <path d="M20 80 H0" stroke="#13296b" stroke-width="10"/>
    <path d="M170 30 L150 84 H176 L158 136 L210 66 H182 L200 30 Z" fill="#fbbf24" stroke="#b45309" stroke-width="4" stroke-linejoin="round"/>
  </svg>`,
  stairs: `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
    <rect width="240" height="160" rx="16" fill="#f0fdf4"/>
    <path d="M20 140 H70 V112 H110 V84 H150 V56 H190 V28 H226" fill="none" stroke="#13296b" stroke-width="8" stroke-linejoin="round"/>
    <path d="M30 120 L210 20" stroke="#16a34a" stroke-width="5" stroke-dasharray="10 8"/>
    <rect x="160" y="96" width="66" height="34" rx="6" fill="#16a34a"/><text x="193" y="118" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="13" fill="#fff">SALIDA</text>
    <g transform="translate(40 66)"><circle cx="10" cy="6" r="6" fill="#e11d48"/><path d="M10 13v18M10 19l-8 6M10 19l8 3M10 31l-6 14M10 31l7 14" stroke="#e11d48" stroke-width="4" stroke-linecap="round"/></g>
  </svg>`,
  alarm: `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
    <rect width="240" height="160" rx="16" fill="#fff1f2"/>
    <path d="M80 120 V78 a40 40 0 0 1 80 0 V120 Z" fill="#e11d48"/><rect x="66" y="118" width="108" height="16" rx="5" fill="#13296b"/>
    <circle cx="120" cy="80" r="12" fill="#fff" opacity=".8"/>
    <path d="M52 60 a70 70 0 0 1 22-30 M188 60 a70 70 0 0 0-22-30 M36 76 a90 90 0 0 1 26-50 M204 76 a90 90 0 0 0-26-50" stroke="#f97316" stroke-width="6" fill="none" stroke-linecap="round"/>
  </svg>`,
  radio: `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
    <rect width="240" height="160" rx="16" fill="#eff6ff"/>
    <rect x="92" y="40" width="56" height="100" rx="10" fill="#13296b"/><rect x="128" y="12" width="8" height="32" rx="3" fill="#13296b"/>
    <rect x="100" y="52" width="40" height="26" rx="4" fill="#5eead4"/><g fill="#94a3b8"><circle cx="108" cy="96" r="5"/><circle cx="120" cy="96" r="5"/><circle cx="132" cy="96" r="5"/><circle cx="108" cy="112" r="5"/><circle cx="120" cy="112" r="5"/><circle cx="132" cy="112" r="5"/></g>
    <path d="M164 60 a30 30 0 0 1 0 40 M178 48 a48 48 0 0 1 0 64" stroke="#2563eb" stroke-width="6" fill="none" stroke-linecap="round"/>
  </svg>`,

  /* íconos de misión */
  bolt:`<svg viewBox="0 0 48 48"><path d="M28 4 L10 28 H22 L18 44 L38 18 H26 Z" fill="#fbbf24" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/></svg>`,
  siren:`<svg viewBox="0 0 48 48"><path d="M12 38 V24 a12 12 0 0 1 24 0 V38Z" fill="#e11d48"/><rect x="8" y="37" width="32" height="6" rx="2" fill="#0b1d4d"/><path d="M6 16l4 3M42 16l-4 3M24 4v5" stroke="#f97316" stroke-width="3" stroke-linecap="round"/></svg>`,
  column:`<svg viewBox="0 0 48 48"><g fill="#2563eb"><circle cx="10" cy="12" r="4"/><circle cx="24" cy="12" r="4"/><circle cx="38" cy="12" r="4"/></g><g stroke="#2563eb" stroke-width="4" stroke-linecap="round"><path d="M10 18v12M24 18v12M38 18v12M10 30l-3 10M24 30l-3 10M38 30l-3 10"/></g><path d="M4 44h40" stroke="#16a34a" stroke-width="3"/></svg>`,
  stretcher:`<svg viewBox="0 0 48 48"><rect x="4" y="22" width="40" height="8" rx="3" fill="#0d9488"/><circle cx="12" cy="18" r="5" fill="#fca5a5"/><path d="M18 18h20" stroke="#5eead4" stroke-width="7" stroke-linecap="round"/><path d="M10 30v8M38 30v8" stroke="#0b1d4d" stroke-width="3"/><circle cx="10" cy="40" r="3" fill="#0b1d4d"/><circle cx="38" cy="40" r="3" fill="#0b1d4d"/></svg>`,
  route:`<svg viewBox="0 0 48 48"><rect x="4" y="4" width="40" height="40" rx="6" fill="#dcfce7"/><path d="M10 38 V24 H24 V12 H38" fill="none" stroke="#16a34a" stroke-width="4" stroke-dasharray="5 4" stroke-linecap="round"/><path d="M34 8l6 4-6 4" fill="#16a34a"/><circle cx="10" cy="38" r="4" fill="#e11d48"/></svg>`,
  badge:`<svg viewBox="0 0 48 48"><path d="M24 4 L40 10 V24 C40 34 33 41 24 44 C15 41 8 34 8 24 V10 Z" fill="#0b1d4d"/><path d="M14 22 h20" stroke="#e11d48" stroke-width="6"/><path d="M24 30 l3 6 h-6z" fill="#fbbf24"/><circle cx="24" cy="16" r="3" fill="#fbbf24"/></svg>`,

  /* pacientes y métodos */
  bed:`<svg viewBox="0 0 48 48"><rect x="4" y="22" width="40" height="10" rx="3" fill="#2563eb"/><circle cx="12" cy="18" r="5" fill="#fca5a5"/><path d="M18 18h22" stroke="#bfdbfe" stroke-width="8" stroke-linecap="round"/><path d="M6 32v10M42 32v10" stroke="#0b1d4d" stroke-width="3"/><rect x="34" y="4" width="10" height="12" rx="2" fill="#0d9488"/><path d="M36 10h2l1-3 2 6 1-3h1" stroke="#fff" stroke-width="1.2" fill="none"/></svg>`,
  wheel:`<svg viewBox="0 0 48 48"><circle cx="20" cy="34" r="10" fill="none" stroke="#0b1d4d" stroke-width="3.5"/><circle cx="22" cy="8" r="5" fill="#fca5a5"/><path d="M22 14v12h12l4 10" stroke="#2563eb" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M14 18v10" stroke="#0b1d4d" stroke-width="3"/></svg>`,
  walker:`<svg viewBox="0 0 48 48"><circle cx="18" cy="8" r="5" fill="#fca5a5"/><path d="M18 14v16M18 20l8 4M18 30l-5 14M18 30l5 14" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/><path d="M28 20h10v24M28 20v24" stroke="#0b1d4d" stroke-width="3" fill="none"/></svg>`,
  blanket:`<svg viewBox="0 0 48 48"><path d="M4 30 L44 24 L44 36 L4 42Z" fill="#f97316"/><circle cx="12" cy="28" r="5" fill="#fca5a5"/><path d="M42 26 l4 -10" stroke="#0b1d4d" stroke-width="3" stroke-linecap="round"/><path d="M8 18 h12" stroke="#94a3b8" stroke-width="3" stroke-dasharray="3 3"/></svg>`,
  hands:`<svg viewBox="0 0 48 48"><circle cx="24" cy="8" r="5" fill="#fca5a5"/><path d="M24 14v10" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/><path d="M8 28 h32" stroke="#0b1d4d" stroke-width="5" stroke-linecap="round"/><path d="M8 28 v16 M40 28 v16" stroke="#0d9488" stroke-width="4" stroke-linecap="round"/><path d="M22 28 l-4 12 M26 28 l4 12" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/></svg>`,
  stairsHelp:`<svg viewBox="0 0 48 48"><path d="M4 44 H14 V36 H22 V28 H30 V20 H38 V12 H46" fill="none" stroke="#0b1d4d" stroke-width="3"/><circle cx="20" cy="10" r="4" fill="#fca5a5"/><circle cx="30" cy="6" r="4" fill="#2563eb"/><path d="M20 14v10M30 10v10M22 18l6-2" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/></svg>`,
  person:`<svg viewBox="0 0 48 48"><circle cx="24" cy="14" r="8" fill="#fca5a5"/><path d="M8 44c0-10 7-16 16-16s16 6 16 16z" fill="#2563eb"/></svg>`,
  medal:`<svg viewBox="0 0 120 120"><path d="M38 6 L60 50 L82 6 H100 L72 60 H48 L20 6Z" fill="#e11d48"/><circle cx="60" cy="78" r="36" fill="#fbbf24" stroke="#b45309" stroke-width="5"/><rect x="53" y="58" width="14" height="40" rx="3" fill="#fff"/><rect x="40" y="71" width="40" height="14" rx="3" fill="#fff"/></svg>`,
};

/* ---------- Contenido ---------- */
const MISSIONS = [
 {
  "id": "m1",
  "title": "Chispa",
  "sub": "Riesgo eléctrico e incendio",
  "icon": "bolt",
  "color": "#fef3c7",
  "intro": "Turno noche en la guardia. Antes de cualquier evacuación, una buena brigadista reconoce los riesgos.",
  "key": [
   "Riesgo eléctrico: contacto directo, indirecto o arco eléctrico.",
   "Para que haya fuego: combustible + comburente (oxígeno) + calor; la reacción en cadena lo mantiene.",
   "El orden y la limpieza también previenen incendios."
  ],
  "rounds": [
   {
    "type": "quiz",
    "img": "plug",
    "q": "¿Qué es el riesgo eléctrico?",
    "opts": [
     "El riesgo originado por el contacto, directo o indirecto, con la corriente eléctrica",
     "Solo el riesgo de que se corte la luz del hospital",
     "Un riesgo que solo afecta a los equipos médicos",
     "El riesgo de que llueva sobre una instalación"
    ],
    "a": 0,
    "exp": "Puede causar daños personales, materiales e interrumpir procesos. La gravedad depende de la intensidad y del tiempo de exposición."
   },
   {
    "type": "quiz",
    "case": {
     "icon": "person",
     "name": "Caso: monitor de la sala 4",
     "text": "Al reconectar un monitor, un enfermero toca con la mano un cable pelado, sin aislación."
    },
    "q": "¿Qué tipo de accidente eléctrico es?",
    "opts": [
     "Contacto indirecto",
     "Arco eléctrico",
     "Contacto directo"
    ],
    "a": 2,
    "exp": "Contacto directo: la persona toca elementos conductores desnudos o no aislados."
   },
   {
    "type": "quiz",
    "case": {
     "icon": "bed",
     "name": "Caso: cama eléctrica",
     "text": "Se derramó suero sobre una cama eléctrica sin conexión a tierra. Al tocar la carcasa metálica, una auxiliar siente la descarga."
    },
    "q": "¿Qué tipo de accidente es?",
    "opts": [
     "Arco eléctrico",
     "Contacto indirecto",
     "Contacto directo"
    ],
    "a": 1,
    "exp": "Contacto indirecto: aparatos que no están bien aislados por golpes, infiltración de líquidos o falta de puesta a tierra."
   },
   {
    "type": "quiz",
    "q": "En el tablero del piso salta una chispa por el aire entre dos bornes. ¿Cómo se llama?",
    "opts": [
     "Tetanización",
     "Contacto indirecto",
     "Cortocircuito a tierra",
     "Arco eléctrico"
    ],
    "a": 3,
    "exp": "El arco eléctrico es un salto o descarga a través del aire por diferencia de potencial entre dos electrodos."
   },
   {
    "type": "quiz",
    "q": "¿Qué puede provocar un contacto eléctrico directo en el cuerpo?",
    "opts": [
     "Solo una pequeña quemadura en la piel",
     "Fibrilación ventricular, paro respiratorio y tetanización muscular",
     "Únicamente un mareo pasajero",
     "Nada, si la persona está calzada"
    ],
    "a": 1,
    "exp": "Puede producir fibrilación ventricular/paro cardíaco, asfixia/paro respiratorio y tetanización (contracción incontrolada de los músculos)."
   },
   {
    "type": "quiz",
    "img": "fireTriangle",
    "q": "Para que se origine un incendio deben estar presentes 3 elementos. ¿Cuáles?",
    "opts": [
     "Combustible, comburente (oxígeno) y fuente de calor",
     "Agua, aire y electricidad",
     "Humo, calor y papel",
     "Gas, luz y metal"
    ],
    "a": 0,
    "exp": "Es el triángulo del fuego. Si se quita uno de los tres, el fuego no puede iniciarse."
   },
   {
    "type": "quiz",
    "q": "¿Qué cuarto elemento es necesario para mantener o propagar el fuego?",
    "opts": [
     "La humedad",
     "El viento",
     "La presión atmosférica",
     "La reacción en cadena"
    ],
    "a": 3,
    "exp": "Con la reacción en cadena el triángulo pasa a ser un tetraedro del fuego."
   },
   {
    "type": "quiz",
    "q": "¿Cuál de estas es una causa frecuente de incendio en una institución?",
    "opts": [
     "Tener las luces de emergencia encendidas",
     "Usar el pasamanos",
     "La falta de orden y limpieza",
     "Señalizar las salidas"
    ],
    "a": 2,
    "exp": "Otras causas: instalaciones eléctricas inadecuadas, cigarrillos, líquidos inflamables mal guardados, chispas de trabajos mecánicos y superficies calientes."
   }
  ]
 },
 {
  "id": "m2",
  "title": "Alerta",
  "sub": "Tipos de evacuación y decisión",
  "icon": "siren",
  "color": "#ffe4e6",
  "intro": "Suena la alarma. ¿Hay que evacuar? ¿Todo el hospital o un sector? Aprendé a clasificar la situación.",
  "key": [
   "La evacuación es el último recurso: se usa cuando ya no es posible refugiarse o defenderse en el lugar.",
   "Debe ser rápida, ordenada, segura y planificada.",
   "Por amplitud: total o parcial. Por previsibilidad: prevista o imprevista. Por desplazamiento: horizontal o vertical."
  ],
  "rounds": [
   {
    "type": "quiz",
    "img": "alarm",
    "q": "¿Qué es evacuar?",
    "opts": [
     "Desocupar un lugar de forma ordenada y planificada por razones de seguridad",
     "Salir corriendo apenas suena una alarma",
     "Esconderse en el baño hasta que llegue ayuda",
     "Llamar a los bomberos y esperar en la sala"
    ],
    "a": 0,
    "exp": "En un hospital incluye pacientes, familiares, visitantes y personal, que van hacia áreas seguras definidas antes."
   },
   {
    "type": "quiz",
    "q": "Una evacuación hospitalaria debe ser…",
    "opts": [
     "Lenta, para no asustar a nadie",
     "Improvisada según cómo venga",
     "Rápida, ordenada, segura y planificada",
     "Decidida por el primer paciente que la pida"
    ],
    "a": 2,
    "exp": "Las acciones deben estar definidas de antemano y a cargo de personal responsable de las brigadas."
   },
   {
    "type": "quiz",
    "q": "Hay humo solo en el servicio de Pediatría del 2.º piso y se desaloja ese servicio. ¿Qué evacuación es, por su amplitud?",
    "opts": [
     "Total",
     "Parcial",
     "Vertical",
     "Prevista"
    ],
    "a": 1,
    "exp": "Parcial: se desaloja una sección o servicio. Son mucho más frecuentes que las totales."
   },
   {
    "type": "quiz",
    "q": "Defensa Civil avisa que mañana el río desbordará y podría inundar la planta baja. ¿Qué tipo de evacuación es, por su previsibilidad?",
    "opts": [
     "Imprevista",
     "Horizontal",
     "Parcial",
     "Prevista"
    ],
    "a": 3,
    "exp": "Prevista: se conoce con cierto margen el momento del impacto (huracanes, algunas inundaciones)."
   },
   {
    "type": "quiz",
    "q": "Un terremoto sacude el edificio sin aviso. ¿Qué evacuación es?",
    "opts": [
     "Prevista",
     "Imprevista",
     "Horizontal",
     "Programada"
    ],
    "a": 1,
    "exp": "Imprevista: el impacto se presenta de forma súbita."
   },
   {
    "type": "quiz",
    "q": "Se trasladan pacientes del ala A al ala B del mismo piso, lejos del humo. ¿Qué evacuación es, por el desplazamiento?",
    "opts": [
     "Horizontal",
     "Vertical",
     "Total",
     "Imprevista"
    ],
    "a": 0,
    "exp": "Horizontal: desplazamiento dentro del mismo piso. Vertical: entre pisos, edificios o hacia el exterior."
   },
   {
    "type": "order",
    "q": "Ocurre un evento sin aviso previo y la amenaza es inminente. Ordená los pasos según el árbol de decisión.",
    "items": [
     "Evaluar la situación",
     "Ordenar la evacuación inmediata",
     "Determinar la secuencia",
     "Ejecutar la evacuación"
    ],
    "exp": "Con aviso previo, en cambio, se decide si evacuar antes del evento o refugiarse en el lugar y reevaluar."
   },
   {
    "type": "quiz",
    "q": "¿Cuándo se considera la evacuación de un hospital?",
    "opts": [
     "Ante cualquier corte de luz",
     "Solo cuando lo pide la familia",
     "Una vez por semana, por rutina",
     "Como último recurso, cuando ya no es posible refugiarse o defenderse en el lugar"
    ],
    "a": 3,
    "exp": "Trasladar pacientes tiene riesgos, sobre todo si tienen soporte vital; por eso se evacúa cuando el lugar ya no es seguro."
   }
  ]
 },
 {
  "id": "m3",
  "title": "Columna",
  "sub": "Cómo actuar durante la evacuación",
  "icon": "column",
  "color": "#dbeafe",
  "intro": "La orden de evacuar llegó. Ahora importa cómo se mueve todo el equipo.",
  "key": [
   "Mantener la calma: no correr, no gritar, no empujar.",
   "Nunca usar ascensores ni montacargas.",
   "No volver a la zona evacuada bajo ningún concepto.",
   "Por escaleras: en fila india, por la derecha y tomándose del pasamanos."
  ],
  "rounds": [
   {
    "type": "order",
    "q": "Suena la alarma en tu sector. Ordená lo que hay que hacer.",
    "items": [
     "Mantener la calma",
     "Despejar los pasillos (sillas bajo los escritorios, cerrar cajones)",
     "Formar una columna con la cabeza hacia la salida",
     "Esperar la orden del brigadista",
     "Bajar por la escalera en fila india, por la derecha",
     "Llegar al punto de reunión y no regresar"
    ],
    "exp": "Si es posible, también conviene cerrar ventanas y puertas de los lugares que se abandonan."
   },
   {
    "type": "quiz",
    "q": "Estás en el 4.º piso y hay un incendio. Tu compañero propone bajar en ascensor “porque es más rápido”. ¿Qué hacés?",
    "opts": [
     "Usamos el ascensor, total es un solo piso",
     "Usamos el montacargas",
     "No: se usan las escaleras de emergencia, nunca ascensores ni montacargas",
     "Esperamos el ascensor y vemos"
    ],
    "a": 2,
    "exp": "En un incendio el ascensor puede detenerse y dejar a las personas atrapadas."
   },
   {
    "type": "quiz",
    "q": "Ya saliste y recordás que dejaste el celular en el office. ¿Qué hacés?",
    "opts": [
     "No regreso bajo ningún concepto",
     "Vuelvo rápido a buscarlo",
     "Le pido a otro que vaya",
     "Vuelvo si veo poco humo"
    ],
    "a": 0,
    "exp": "No hay que demorarse en recoger objetos personales ni volver a la zona evacuada: quizás no haya una segunda oportunidad."
   },
   {
    "type": "quiz",
    "q": "Durante la evacuación, ¿de quién acatás las órdenes?",
    "opts": [
     "De cualquier paciente",
     "Del primero que grite",
     "Únicamente del Guía de Sector",
     "De nadie: cada uno sale como puede"
    ],
    "a": 2,
    "exp": "El Guía de Sector regula la velocidad de la columna para que no se formen atascamientos."
   },
   {
    "type": "quiz",
    "q": "Un compañero tiene auriculares y no escuchó la alarma. ¿Qué hacés?",
    "opts": [
     "Nada, ya se va a dar cuenta",
     "Le aviso y seguimos juntos con la columna",
     "Le grito desde la escalera",
     "Lo dejo, no hay tiempo"
    ],
    "a": 1,
    "exp": "Si algún compañero no recibió la alarma, hay que avisarle sin demorarse."
   },
   {
    "type": "quiz",
    "img": "stairs",
    "q": "¿Cómo se usa la escalera durante una evacuación?",
    "opts": [
     "Corriendo, de a dos escalones",
     "Por el medio, empujando para avanzar",
     "Sentados, deslizándose",
     "En fila india, sin correr, por la mano derecha y tomándose del pasamanos"
    ],
    "a": 3,
    "exp": "Así se evitan caídas y se deja lugar a brigadistas y bomberos."
   },
   {
    "type": "quiz",
    "q": "En los simulacros, ¿qué es más importante?",
    "opts": [
     "Ser los más rápidos",
     "Priorizar el orden por sobre la velocidad",
     "Terminar antes que otros hospitales",
     "Hacerlo sin avisar al personal"
    ],
    "a": 1,
    "exp": "Es la “regla de oro” del entrenamiento: una evacuación desordenada genera nuevos accidentes."
   }
  ]
 },
 {
  "id": "m4",
  "title": "Pacientes",
  "sub": "Movilización y traslado",
  "icon": "stretcher",
  "color": "#ccfbf1",
  "intro": "Cada paciente necesita un método distinto. Elegí bien cómo movilizarlo.",
  "key": [
   "Camas y camillas: solo para pacientes en decúbito supino o con soporte vital (pueden hacer falta hasta 6 personas).",
   "Técnicas por levantamiento: más rápidas y fáciles. Por arrastre: más lentas y requieren más entrenamiento.",
   "“Ambulatorio” no significa que salga solo: en escaleras puede necesitar ayuda."
  ],
  "rounds": [
   {
    "type": "quiz",
    "case": {
     "icon": "bed",
     "name": "Cama 12 · UTI",
     "text": "Paciente con asistencia respiratoria mecánica, conectado a varios equipos.",
     "chip": "Soporte vital"
    },
    "q": "¿Cómo lo movilizás?",
    "opts": [
     {
      "t": "En cama o camilla, con varias personas",
      "i": "bed"
     },
     {
      "t": "Caminando con ayuda",
      "i": "walker"
     },
     {
      "t": "Arrastre con manta",
      "i": "blanket"
     },
     {
      "t": "En silla de ruedas",
      "i": "wheel"
     }
    ],
    "a": 0,
    "exp": "Camas y camillas se reservan para pacientes en decúbito supino o con soporte vital. Pueden hacer falta hasta 6 personas."
   },
   {
    "type": "quiz",
    "case": {
     "icon": "walker",
     "name": "Cama 5 · 5.º piso",
     "text": "Señora de 82 años, ambulatoria, usa andador. Los ascensores están fuera de servicio.",
     "chip": "Evacuación vertical"
    },
    "q": "¿Qué hacés?",
    "opts": [
     {
      "t": "La acompaño por la escalera con asistencia",
      "i": "stairsHelp"
     },
     {
      "t": "Le indico la escalera y que baje sola",
      "i": "walker"
     },
     {
      "t": "Espero a que vuelva el ascensor",
      "i": "person"
     }
    ],
    "a": 0,
    "exp": "Que un paciente sea ambulatorio no significa que pueda salir sin ayuda, sobre todo si debe bajar varios pisos por escalera."
   },
   {
    "type": "quiz",
    "case": {
     "icon": "blanket",
     "name": "Pasillo de Clínica Médica",
     "text": "Paciente inconsciente en el piso del pasillo. Hay humo y no hay camillas libres. Hay que moverlo por el mismo piso.",
     "chip": "Horizontal"
    },
    "q": "¿Qué técnica usás?",
    "opts": [
     {
      "t": "Lo cargo a hombros y corro",
      "i": "person"
     },
     {
      "t": "Lo dejo y busco una camilla en otro piso",
      "i": "bed"
     },
     {
      "t": "Arrastre con manta o sábana",
      "i": "blanket"
     }
    ],
    "a": 2,
    "exp": "El arrastre con manta o sábana es útil en desplazamientos horizontales."
   },
   {
    "type": "quiz",
    "case": {
     "icon": "hands",
     "name": "Guardia",
     "text": "Adolescente liviano con un esguince de tobillo. Hay dos rescatadores disponibles."
    },
    "q": "¿Qué técnica conviene?",
    "opts": [
     {
      "t": "Mano a mano, formando una silla",
      "i": "hands"
     },
     {
      "t": "Arrastre por las axilas",
      "i": "blanket"
     },
     {
      "t": "Cama con 6 personas",
      "i": "bed"
     }
    ],
    "a": 0,
    "exp": "Es una técnica por levantamiento: rápida, sin excesivo esfuerzo y fácil de aplicar."
   },
   {
    "type": "quiz",
    "q": "¿Qué técnicas son las más rápidas, requieren menos esfuerzo y son fáciles de aplicar?",
    "opts": [
     "Las técnicas por arrastre",
     "Las de cama con ruedas",
     "Las técnicas por levantamiento",
     "Ninguna: todas son iguales"
    ],
    "a": 2,
    "exp": "Las de arrastre son más lentas y requieren más esfuerzo y entrenamiento."
   },
   {
    "type": "quiz",
    "q": "¿Dónde conviene guardar los equipos especiales para bajar pacientes por escaleras?",
    "opts": [
     "En un depósito central, bajo llave",
     "En las áreas que más posibilidades tienen de usarlos",
     "En la dirección del hospital",
     "En la casa del jefe de mantenimiento"
    ],
    "a": 1,
    "exp": "En una emergencia casi no hay tiempo para ir a buscar equipamiento a otros lugares."
   },
   {
    "type": "quiz",
    "q": "Para evitar lesiones al personal, ¿dónde conviene ubicar de antemano a los pacientes que necesitan camilla?",
    "opts": [
     "En el último piso, lejos del ruido",
     "En cualquier sala libre",
     "Junto a los ascensores",
     "Cerca de los puntos de acceso a los transportes de evacuación"
    ],
    "a": 3,
    "exp": "Así el traslado hasta la ambulancia, el micro o el helicóptero es más corto y seguro."
   }
  ]
 },
 {
  "id": "m5",
  "title": "Ruta",
  "sub": "Rutas de evacuación y zona segura",
  "icon": "route",
  "color": "#dcfce7",
  "intro": "Hay fuego en el pasillo principal. Encontrá la ruta alterna hasta la escalera segura.",
  "key": [
   "Ruta principal: la más ancha, corta y menos vulnerable; se usa primero.",
   "Ruta alterna: se usa si la principal está bloqueada o es insegura.",
   "Zona de seguridad: áreas amplias y seguras elegidas con anterioridad."
  ],
  "rounds": [
   {
    "type": "quiz",
    "q": "¿Qué es una ruta de evacuación?",
    "opts": [
     "Cualquier pasillo que esté cerca",
     "Corredores, puertas, escaleras y áreas identificadas antes como seguras para escapar del riesgo",
     "El camino que elige cada persona en el momento",
     "El ascensor principal"
    ],
    "a": 1,
    "exp": "Pueden ser principales o alternas."
   },
   {
    "type": "route",
    "q": "Llevá a la enfermera (🔴) desde la sala hasta una salida segura. Tocá las casillas celestes o usá las flechas.",
    "exp": "La ruta principal estaba bloqueada por el fuego: usaste la ruta alterna. Nunca el ascensor.",
    "map": [
     "###########",
     "#S....#FFX#",
     "####.A#.###",
     "#....#....#",
     "#.##...##.#",
     "#.#..#..#E#",
     "###########"
    ]
   },
   {
    "type": "quiz",
    "q": "¿Cuándo se usa una ruta alterna?",
    "opts": [
     "Cuando la ruta principal está bloqueada o es insegura",
     "Siempre, por las dudas",
     "Solo si lo pide un paciente",
     "Nunca: solo existe la principal"
    ],
    "a": 0,
    "exp": "Las rutas alternas son las que aparecen como más adecuadas y seguras cuando las principales no se pueden usar."
   },
   {
    "type": "quiz",
    "q": "¿Qué es la zona de seguridad?",
    "opts": [
     "El estacionamiento de ambulancias, siempre",
     "El lugar que cada uno elige al salir",
     "La terraza del hospital",
     "Áreas amplias y seguras elegidas con anterioridad para recibir a quienes evacuaron"
    ],
    "a": 3,
    "exp": "Se definen antes de la emergencia: en el mismo piso, pisos adyacentes o el exterior."
   },
   {
    "type": "quiz",
    "q": "¿Cuál es una medida de protección activa?",
    "opts": [
     "Dejar cajas en el pasillo para usarlas después",
     "Trabar las puertas de emergencia",
     "Mantener las zonas de paso y salidas libres de obstáculos",
     "Usar los pasillos como depósito"
    ],
    "a": 2,
    "exp": "No hay que obstruir pasillos, escaleras, puertas ni salidas de emergencia."
   }
  ]
 },
 {
  "id": "m6",
  "title": "Mando",
  "sub": "Roles, rastreo y comunicación",
  "icon": "badge",
  "color": "#e0e7ff",
  "intro": "Toda evacuación tiene una cadena de mando. Conocé quién es quién y cómo no perder a ningún paciente.",
  "key": [
   "Coordinador General de la Emergencia: brazalete rojo. Guía de Sector: chaleco naranja.",
   "Rastreo del paciente: salida de la unidad → zona de reunión → destino.",
   "La historia clínica acompaña al paciente.",
   "Las líneas fijas colapsan: radios, SMS y redes son más resistentes."
  ],
  "rounds": [
   {
    "type": "quiz",
    "q": "¿Cómo se identifica al Coordinador General de la Emergencia?",
    "opts": [
     "Con brazalete rojo",
     "Con chaleco naranja",
     "Con casco blanco",
     "Con guardapolvo verde"
    ],
    "a": 0,
    "exp": "Toma las decisiones una vez detectada la emergencia y decide la evacuación parcial o total junto a la Jefatura Médica."
   },
   {
    "type": "quiz",
    "q": "¿Y al Guía de Sector?",
    "opts": [
     "Con brazalete rojo",
     "Con gorra azul",
     "Con chaleco naranja",
     "No usa identificación"
    ],
    "a": 2,
    "exp": "Conduce al personal, visitas y pacientes ambulatorios hasta el punto de reunión."
   },
   {
    "type": "quiz",
    "q": "Antes de dejar el sector, ¿qué revisa el Guía de Sector?",
    "opts": [
     "Solo la sala de enfermería",
     "Baños, salas, oficinas y office, para asegurar que no quede nadie",
     "Nada: sale primero para abrir la puerta",
     "Solo las ventanas"
    ],
    "a": 1,
    "exp": "También regula la velocidad de la columna para evitar atascamientos en pasillos y escaleras."
   },
   {
    "type": "quiz",
    "q": "¿Quién decide los cortes de gas y electricidad?",
    "opts": [
     "Cualquier enfermero",
     "Los familiares",
     "El paciente más cercano al tablero",
     "El Coordinador de la Brigada, junto al personal de mantenimiento"
    ],
    "a": 3,
    "exp": "Los cortes de suministro se hacen según el plan, para no generar nuevos riesgos."
   },
   {
    "type": "order",
    "q": "Ordená los puntos de rastreo del paciente evacuado.",
    "items": [
     "Salida de la unidad (registro inicial)",
     "Llegada y salida de la zona de reunión",
     "Llegada confirmada a la institución receptora"
    ],
    "exp": "Hay que saber en todo momento dónde está cada paciente."
   },
   {
    "type": "quiz",
    "q": "¿Qué pasa con la historia clínica cuando se evacúa a un paciente?",
    "opts": [
     "Se queda en el hospital, bajo llave",
     "Debe acompañar al paciente; si no hay copia, se envía el original",
     "Se tira para no perder tiempo",
     "La lleva la familia a su casa"
    ],
    "a": 1,
    "exp": "Evacuar sin historia clínica obliga al centro receptor a reconstruir los antecedentes desde cero."
   },
   {
    "type": "quiz",
    "q": "Las etiquetas de colores para identificar a pacientes críticos se pegan…",
    "opts": [
     "En los pacientes",
     "En la historia clínica",
     "En la puerta de la habitación",
     "En la camilla vacía"
    ],
    "a": 0,
    "exp": "Se pegan en el paciente, no en la historia clínica, para que la identificación viaje con él."
   },
   {
    "type": "quiz",
    "img": "radio",
    "q": "Las líneas de teléfono fijo colapsan durante el desastre. ¿Qué es más resistente?",
    "opts": [
     "Esperar a que vuelva la línea",
     "Mandar una carta",
     "Gritar por la ventana",
     "Radios, SMS y redes sociales"
    ],
    "a": 3,
    "exp": "Los mensajes de texto y las redes suelen funcionar cuando las llamadas de voz no. Conviene entrenar al personal para usarlos."
   },
   {
    "type": "quiz",
    "q": "Según la Ley 1346/04 de CABA, ¿cada cuánto deben hacerse simulacros?",
    "opts": [
     "Una vez cada 5 años",
     "Solo cuando hay un incendio",
     "Al menos dos veces al año",
     "Nunca, son opcionales"
    ],
    "a": 2,
    "exp": "La norma también exige un registro actualizado de las personas con discapacidad o imposibilitadas."
   }
  ]
 }
];

const RANKS = [
  {min:0, name:'Aspirante', emoji:'🩺'},
  {min:1500, name:'Brigadista', emoji:'🧯'},
  {min:3500, name:'Guía de Sector', emoji:'🦺'},
  {min:5500, name:'Coordinador/a de Emergencia', emoji:'🚨'},
];

/* ---------- Estado ---------- */
/* URL del ranking en línea. Vacío = ranking solo en este dispositivo. */
const API_BASE = 'https://codigo-rojo-ranking.vercel.app';
const STORE_KEY = 'codigo-rojo-v2';
let db = load();
function load(){
  try{ const s = JSON.parse(localStorage.getItem(STORE_KEY)); if(s && s.players) return s; }catch(e){}
  const fresh = {current:'', players:{}, sound:true};
  try{ // migrar la versión anterior (un solo jugador)
    const old = JSON.parse(localStorage.getItem('codigo-rojo-v1'));
    if(old && old.name){ const k=keyOf(old.name); fresh.players[k]={name:old.name, progress:old.progress||{}, updated:Date.now()}; fresh.current=k; fresh.sound=old.sound!==false; }
  }catch(e){}
  return fresh;
}
function newId(){ try{ return crypto.randomUUID().replace(/-/g,''); }catch(e){ return Date.now().toString(36)+Math.random().toString(36).slice(2,12); } }
function keyOf(n){ return n.trim().toLowerCase().replace(/\s+/g,' '); }
function persist(){ try{ localStorage.setItem(STORE_KEY, JSON.stringify(db)); }catch(e){} }
const player = () => db.players[db.current];
const save = {
  get name(){ return player() ? player().name : ''; },
  get progress(){ return player() ? player().progress : {}; },
  get sound(){ return db.sound; }, set sound(v){ db.sound = v; },
};
function login(n){
  const k = keyOf(n);
  if(!db.players[k]) db.players[k] = {name:n.trim(), progress:{}, updated:Date.now()};
  if(!db.players[k].id) db.players[k].id = newId();
  db.current = k; persist();
}
const xpOf = p => Object.values(p.progress).reduce((a,m)=>a+(m.best||0),0);
const starsOf = p => Object.values(p.progress).reduce((a,m)=>a+(m.stars||0),0);
function ranking(){
  return Object.entries(db.players).map(([k,p])=>({k, name:p.name, xp:xpOf(p), stars:starsOf(p), done:Object.keys(p.progress).length, updated:p.updated||0}))
    .sort((a,b)=> b.xp-a.xp || b.stars-a.stars || a.updated-b.updated);
}
function positionOf(k){ return ranking().findIndex(r=>r.k===k)+1; }
function rowsHTML(list, meName){
  const medal = i => ['🥇','🥈','🥉'][i] || `<span class="pos">${i+1}</span>`;
  if(!list.length) return `<p class="empty">Todavía no hay puntajes. ¡Completá una misión y sé la primera persona del ranking!</p>`;
  return `<ol class="board-list">${list.map((r,i)=>`
      <li class="${meName && keyOf(r.name)===meName?'me':''}">
        <span class="medal">${medal(i)}</span>
        <span class="who"><b>${esc(r.name)}</b><small>${rankOf(r.xp).emoji} ${rankOf(r.xp).name} · ${r.done}/6 misiones</small></span>
        <span class="st">★ ${r.stars}</span>
        <span class="pts">${Number(r.xp).toLocaleString('es-AR')}<small>XP</small></span>
      </li>`).join('')}</ol>`;
}
function boardHTML(limit=10){
  const local = ranking().filter(r=>r.xp>0).slice(0,limit);
  return `<section class="card board fade">
    <div class="board-head"><div><span class="tag" style="background:#fef3c7;color:#b45309">Ranking</span><h2>🏆 Top ${limit} brigadistas</h2></div>
      <small id="boardSrc">${API_BASE?'🌎 Cargando ranking global…':'Guardado en este dispositivo'}</small></div>
    <div id="boardRows">${rowsHTML(local, db.current)}</div>
    ${!API_BASE && local.length ? `<div class="board-foot"><button class="link-btn" id="clearBoard">Borrar ranking</button></div>`:''}
  </section>`;
}
async function loadGlobalBoard(){
  if(!API_BASE) return;
  try{
    const r = await fetch(API_BASE+'/api/scores', {cache:'no-store'});
    if(!r.ok) throw 0;
    const data = await r.json();
    const rows = document.getElementById('boardRows'), src = document.getElementById('boardSrc');
    if(rows) rows.innerHTML = rowsHTML((data.top||[]).slice(0,10), db.current);
    if(src) src.textContent = `🌎 Ranking global · ${data.total||0} jugadores`;
  }catch(e){
    const src = document.getElementById('boardSrc'); if(src) src.textContent = 'Sin conexión: mostrando este dispositivo';
  }
}
async function submitScore(){
  const p = player(); if(!API_BASE || !p) return;
  try{
    await fetch(API_BASE+'/api/scores', {method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({id:p.id, name:p.name, xp:xpOf(p), stars:starsOf(p), done:Object.keys(p.progress).length})});
  }catch(e){}
}
function shareText(){
  const xp = totalXP(), r = rankOf(xp);
  return `🚨 Hice ${xp.toLocaleString('es-AR')} XP en Código Rojo y soy ${r.name}. ¿Sabés qué hacer si suena la alarma en un hospital? ¡Superame!`;
}
async function share(){
  const url = location.href.split('#')[0], text = shareText();
  try{ if(navigator.share){ await navigator.share({title:'Código Rojo', text, url}); return; } }catch(e){ return; }
  window.open('https://wa.me/?text='+encodeURIComponent(text+' '+url), '_blank', 'noopener');
}
function wireBoard(after){
  loadGlobalBoard();
  const b = document.getElementById('clearBoard'); if(!b) return;
  b.onclick = () => {
    if(!b.dataset.sure){ b.dataset.sure='1'; b.textContent='Tocá de nuevo para borrar a todos los jugadores'; return; }
    db.players = {}; db.current=''; persist(); updateTop(); showIntro();
  };
}

const totalXP = () => player() ? xpOf(player()) : 0;
const rankOf = xp => RANKS.filter(r=>xp>=r.min).pop();
const $app = document.getElementById('app');

/* ---------- Sonido (WebAudio, sin archivos) ---------- */
let actx;
function tone(freqs, dur=.12, type='sine', gap=.09){
  if(!save.sound) return;
  try{
    actx = actx || new (window.AudioContext||window.webkitAudioContext)();
    freqs.forEach((f,i)=>{
      const o=actx.createOscillator(), g=actx.createGain(), t=actx.currentTime+i*gap;
      o.type=type; o.frequency.value=f; g.gain.setValueAtTime(.0001,t);
      g.gain.exponentialRampToValueAtTime(.18,t+.01); g.gain.exponentialRampToValueAtTime(.0001,t+dur);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t+dur+.02);
    });
  }catch(e){}
}
const sfx = { ok:()=>tone([660,880]), bad:()=>tone([220,160],.18,'square'), click:()=>tone([520],.05), win:()=>tone([523,659,784,1047],.18,'triangle',.12) };

/* ---------- Utilidades ---------- */
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
function toast(msg){ const t=document.createElement('div'); t.className='toast'; t.textContent=msg; document.body.appendChild(t); setTimeout(()=>t.remove(),2200); }
function updateTop(){
  document.getElementById('xpTotal').textContent = totalXP().toLocaleString('es-AR')+' XP';
  document.getElementById('soundBtn').textContent = save.sound ? '🔊' : '🔇';
}
function starsHTML(n, big){ return [1,2,3].map(i=>`<span class="${i<=n?'on':''}">★</span>`).join(''); }
const isUnlocked = i => i===0 || !!save.progress[MISSIONS[i-1].id];

/* ---------- Pantallas ---------- */
function showIntro(){
  stopTimer();
  $app.innerHTML = `
  <section class="card hero fade">
    <div>
      <span class="tag">Simulador de brigada · Enfermería</span>
      <h1>Cuando suena la alarma, <span>vos sabés qué hacer.</span></h1>
      <p>Seis misiones sobre riesgo eléctrico, incendios y evacuación hospitalaria. Resolvé casos reales, movilizá pacientes y guiá a tu equipo hasta la zona segura.</p>
      <div class="name-row">
        <input id="nameIn" maxlength="28" placeholder="Tu nombre de brigadista" value="" aria-label="Tu nombre">
        <button class="btn" id="startBtn">Comenzar ➜</button>
      </div>
      <p class="nick-hint">🔒 Usá un apodo, no tu nombre real: aparece en el ranking público. <a href="legal.html#privacidad">Privacidad</a></p>
      <div class="how">
        <div><b>❤️ 3 vidas</b>Cada error resta una vida por misión.</div>
        <div><b>⏱️ Contra reloj</b>Responder rápido suma puntos extra.</div>
        <div><b>⭐ Rangos</b>De Aspirante a Coordinador/a de Emergencia.</div>
      </div>
    </div>
    <div class="hero-art">${SVG.hero}</div>
  </section>
  ${boardHTML(10)}
  <p class="hint">¿Ya jugaste en este dispositivo? Escribí el mismo nombre y seguís donde dejaste.</p>`;
  wireBoard();
  const go = () => {
    const n = document.getElementById('nameIn').value.trim();
    if(!n){ toast('Escribí tu nombre para empezar'); document.getElementById('nameIn').focus(); return; }
    login(n); sfx.click(); showMap();
  };
  document.getElementById('startBtn').onclick = go;
  document.getElementById('nameIn').onkeydown = e => { if(e.key==='Enter') go(); };
}

function showMap(){
  stopTimer();
  const xp = totalXP(), r = rankOf(xp), done = MISSIONS.every(m=>save.progress[m.id]);
  $app.innerHTML = `
  <div class="map-head fade">
    <div><small style="color:var(--muted);font-weight:600">Hola, ${esc(save.name)} 👋 · <button class="link-btn" id="switchBtn">Cambiar jugador</button></small><h2>Tablero de misiones</h2></div>
    <div class="rank-pill"><span class="dot">${r.emoji}</span><div><b>${r.name}</b><br><small style="color:var(--muted)">${xp.toLocaleString('es-AR')} XP</small></div></div>
  </div>
  <div class="missions">
    ${MISSIONS.map((m,i)=>{
      const p = save.progress[m.id];
      return `<button class="card mission fade ${isUnlocked(i)?'':'locked'}" data-i="${i}" style="animation-delay:${i*50}ms">
        <div class="ico" style="background:${m.color}">${SVG[m.icon]}</div>
        <div><div class="num">MISIÓN ${i+1}</div><h3>${m.title}</h3><p>${m.sub}</p>
        <div class="stars">${starsHTML(p?p.stars:0)}</div></div>
      </button>`;}).join('')}
  </div>
  <div class="card final-cta fade">
    <div><b style="font-family:Sora,Inter,system-ui,sans-serif;font-size:18px">Certificado de Brigadista</b><p>${done?'¡Completaste todas las misiones! Ya podés ver tu certificado.':'Completá las 6 misiones para desbloquearlo.'}</p></div>
    <button class="btn" id="certBtn" ${done?'':'disabled'}>Ver certificado</button>
  </div>
  <div style="margin-top:18px">${boardHTML(10)}</div>`;
  wireBoard();
  document.getElementById('switchBtn').onclick = () => { db.current=''; persist(); updateTop(); showIntro(); };
  $app.querySelectorAll('.mission').forEach(b=>b.onclick=()=>{ sfx.click(); startMission(+b.dataset.i); });
  document.getElementById('certBtn').onclick = showCert;
  updateTop();
}

/* ---------- Motor de misión ---------- */
let run = null, timerId = null;
const ROUND_TIME = 30;

function startMission(i){
  const m = MISSIONS[i];
  run = { i, m, r:0, lives:3, score:0, correct:0, answered:0 };
  $app.innerHTML = `
    <section class="card round fade" style="text-align:center">
      <div class="ico" style="width:84px;height:84px;margin:0 auto 10px;border-radius:22px;display:grid;place-items:center;background:${m.color}">${SVG[m.icon].replace('<svg','<svg width="54" height="54"')}</div>
      <span class="tag">Misión ${i+1} · ${m.rounds.length} desafíos</span>
      <h2 style="font-size:28px;margin:10px 0 6px">${m.title}: ${m.sub}</h2>
      <p style="color:#334155;max-width:560px;margin:0 auto 18px;line-height:1.55">${m.intro}</p>
      <div class="row-btns"><button class="btn secondary" id="backBtn">Volver</button><button class="btn" id="goBtn">¡Vamos! ➜</button></div>
    </section>`;
  document.getElementById('backBtn').onclick = showMap;
  document.getElementById('goBtn').onclick = () => { sfx.click(); renderRound(); };
}

function hud(){
  const {m,i,r,lives,score} = run;
  return `<div class="hud">
    <div class="title"><small>Misión ${i+1} · Desafío ${r+1} de ${m.rounds.length}</small><h2>${m.title}</h2></div>
    <div class="lives" aria-label="${lives} vidas">${[0,1,2].map(k=>`<span class="${k<lives?'':'lost'}">❤️</span>`).join('')}</div>
    <div class="score">${score} pts</div>
  </div>
  <div class="progress"><i style="width:${(r/m.rounds.length)*100}%"></i></div>`;
}

function renderRound(){
  stopTimer();
  const rd = run.m.rounds[run.r];
  if(rd.type==='quiz') renderQuiz(rd);
  else if(rd.type==='order') renderOrder(rd);
  else if(rd.type==='route') renderRoute(rd);
  window.scrollTo({top:0,behavior:'smooth'});
}

function startTimer(onTimeout){
  const bar = document.querySelector('.timer i'), box = document.querySelector('.timer');
  run.t0 = performance.now();
  const tick = () => {
    const left = Math.max(0, 1 - (performance.now()-run.t0)/(ROUND_TIME*1000));
    if(bar) bar.style.transform = `scaleX(${left})`;
    if(box) box.classList.toggle('low', left<.25);
    if(left<=0){ stopTimer(); onTimeout(); return; }
    timerId = requestAnimationFrame(tick);
  };
  timerId = requestAnimationFrame(tick);
}
function stopTimer(){ if(timerId) cancelAnimationFrame(timerId); timerId=null; }
function timeBonus(){ const s=(performance.now()-run.t0)/1000; return Math.max(0, Math.round((ROUND_TIME-s)*3)); }

function caseHTML(c){
  return `<div class="case"><div class="avatar">${SVG[c.icon]}</div><div><b>${esc(c.name)}</b><span>${esc(c.text)}</span>${c.chip?`<br><span class="chip">${esc(c.chip)}</span>`:''}</div></div>`;
}

function renderQuiz(rd){
  const order = rd.opts.map((o,idx)=>idx); // orden fijo: coincide con el banco de preguntas
  $app.innerHTML = hud() + `<div class="timer"><i></i></div>
  <section class="card round fade">
    ${rd.img?`<div class="illu">${SVG[rd.img]}</div>`:''}
    ${rd.case?caseHTML(rd.case):''}
    <div class="q">${esc(rd.q)}</div>
    <div class="opts" id="opts">
      ${order.map((idx,k)=>{ const o=rd.opts[idx]; const t=typeof o==='string'?o:o.t;
        const ico = typeof o==='object' && o.i ? `<span class="oi">${SVG[o.i]}</span>` : '';
        return `<button class="opt" data-idx="${idx}"><span class="k">${String.fromCharCode(65+k)}</span>${ico}<span>${esc(t)}</span></button>`; }).join('')}
    </div>
    <div id="fb"></div>
  </section>`;
  const opts = document.getElementById('opts');
  const answer = idx => {
    stopTimer(); opts.classList.add('locked');
    const ok = idx===rd.a;
    opts.querySelectorAll('.opt').forEach(b=>{
      const v=+b.dataset.idx;
      if(v===rd.a) b.classList.add('good'); else if(v===idx) b.classList.add('bad'); else b.classList.add('dim');
    });
    resolve(ok, rd.exp, idx===-1 ? '¡Se acabó el tiempo!' : null);
  };
  opts.querySelectorAll('.opt').forEach(b=>b.onclick=()=>answer(+b.dataset.idx));
  startTimer(()=>answer(-1));
}

function renderOrder(rd){
  const items = rd.items, pool = shuffle(items.map((t,i)=>i));
  let step = 0, mistakes = 0;
  $app.innerHTML = hud() + `
  <section class="card round fade">
    <span class="tag" style="background:#dbeafe;color:var(--blue)">Ordenar</span>
    <div class="q">${esc(rd.q)}</div>
    <div class="order-slots" id="slots">${items.map((_,i)=>`<div class="slot"><span class="n">${i+1}</span><span>…</span></div>`).join('')}</div>
    <div class="pool" id="pool">${pool.map(i=>`<button class="opt" data-i="${i}">${esc(items[i])}</button>`).join('')}</div>
    <div id="fb"></div>
  </section>`;
  run.t0 = performance.now();
  const slots = document.querySelectorAll('.slot');
  document.querySelectorAll('#pool .opt').forEach(b=>b.onclick=()=>{
    const i=+b.dataset.i;
    if(i===step){
      sfx.click(); b.classList.add('used');
      slots[step].classList.add('filled'); slots[step].lastElementChild.textContent = items[i];
      step++;
      if(step===items.length){
        document.getElementById('pool').remove();
        resolve(mistakes===0, rd.exp, mistakes?`Completaste el orden con ${mistakes} error${mistakes>1?'es':''}.`:null, true);
      }
    } else {
      mistakes++; sfx.bad(); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
      if(mistakes===2){ loseLife(); if(run.lives<=0) return endMission(false); }
    }
  });
}

/* Ruta: mapa con BFS para calcular el recorrido óptimo */
function renderRoute(rd){
  const map = rd.map.map(r=>r.split('')), H=map.length, W=map[0].length;
  let pos; map.forEach((row,y)=>row.forEach((c,x)=>{ if(c==='S') pos={x,y}; }));
  const passable = c => c!=='#' && c!=='X';
  // óptimo
  const dist = (()=>{ const q=[[pos.x,pos.y,0]], seen=new Set([pos.x+','+pos.y]);
    while(q.length){ const [x,y,d]=q.shift(); if(map[y][x]==='E') return d;
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{ const nx=x+dx, ny=y+dy, c=map[ny]?.[nx];
        if(c && passable(c) && c!=='F' && c!=='A' && !seen.has(nx+','+ny)){ seen.add(nx+','+ny); q.push([nx,ny,d+1]); } }); }
    return 99; })();
  let steps = 0, trail = new Set([pos.x+','+pos.y]), done = false, hazards = 0;

  $app.innerHTML = hud() + `
  <section class="card round fade">
    <span class="tag" style="background:#dcfce7;color:var(--green)">Mapa del piso</span>
    <div class="q">${esc(rd.q)}</div>
    <div class="route-wrap">
      <div><div class="grid" id="grid" style="grid-template-columns:repeat(${W},1fr)"></div></div>
      <div>
        <div class="legend">
          <div><i style="background:var(--red);border-radius:50%"></i> Vos</div>
          <div><i style="background:#fed7aa">🔥</i> Fuego / humo</div>
          <div><i style="background:#e9d5ff">🛗</i> Ascensor</div>
          <div><i style="background:#94a3b8">🚫</i> Salida principal bloqueada</div>
          <div><i style="background:#22c55e;color:#fff">🚪</i> Escalera de emergencia</div>
        </div>
        <div class="pad" aria-label="Controles">
          <span></span><button data-d="0,-1" aria-label="Arriba">▲</button><span></span>
          <button data-d="-1,0" aria-label="Izquierda">◀</button><button data-d="0,1" aria-label="Abajo">▼</button><button data-d="1,0" aria-label="Derecha">▶</button>
        </div>
        <p style="text-align:center;font-size:13px;color:var(--muted)">Pasos: <b id="steps">0</b></p>
      </div>
    </div>
    <div id="fb"></div>
  </section>`;
  run.t0 = performance.now();
  const grid = document.getElementById('grid');
  const draw = () => {
    grid.innerHTML = '';
    for(let y=0;y<H;y++) for(let x=0;x<W;x++){
      const c = map[y][x], d = document.createElement('div');
      const near = !done && Math.abs(x-pos.x)+Math.abs(y-pos.y)===1 && c!=='#';
      d.className = 'cell ' + ({'#':'wall','F':'fire','A':'lift','E':'exit','X':'exit blocked'}[c]||'floor') + (near?' near':'') + (trail.has(x+','+y)&&c!=='E'?' trail':'');
      d.innerHTML = ({F:'🔥',A:'🛗',E:'🚪',X:'🚫'}[c]||'') + (pos.x===x&&pos.y===y?'<span class="me">🩺</span>':'');
      if(near) d.onclick = () => move(x-pos.x, y-pos.y);
      grid.appendChild(d);
    }
    document.getElementById('steps').textContent = steps;
  };
  const move = (dx,dy) => {
    if(done) return;
    const nx=pos.x+dx, ny=pos.y+dy, c=map[ny]?.[nx];
    if(!c || c==='#') return;
    if(c==='X'){ sfx.bad(); toast('🚫 La salida principal está bloqueada'); return; }
    if(c==='F'){ sfx.bad(); hazards++; loseLife(); toast('🔥 ¡No atravieses el fuego! Buscá la ruta alterna'); if(run.lives<=0) return endMission(false); return; }
    if(c==='A'){ sfx.bad(); hazards++; loseLife(); toast('🛗 ¡Nunca uses el ascensor en un incendio!'); if(run.lives<=0) return endMission(false); return; }
    pos={x:nx,y:ny}; steps++; trail.add(nx+','+ny); sfx.click();
    if(c==='E'){
      done = true; draw();
      const extra = Math.max(0, steps-dist);
      const bonus = Math.max(0, 150 - extra*15);
      run.score += bonus; // bonus de eficiencia
      resolve(hazards===0, rd.exp + ` Recorrido: ${steps} pasos (óptimo: ${dist}).`, hazards?'Llegaste, pero te expusiste a un riesgo.':null, true);
      return;
    }
    draw();
  };
  document.querySelectorAll('.pad button').forEach(b=>b.onclick=()=>{ const [dx,dy]=b.dataset.d.split(',').map(Number); move(dx,dy); });
  run.keyHandler = e => { const k={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key]; if(k){ e.preventDefault(); move(...k);} };
  document.addEventListener('keydown', run.keyHandler);
  draw();
}

function loseLife(){
  run.lives = Math.max(0, run.lives-1);
  const l = document.querySelector('.lives');
  if(l){ l.innerHTML = [0,1,2].map(k=>`<span class="${k<run.lives?'':'lost'}">❤️</span>`).join(''); l.classList.remove('shake'); void l.offsetWidth; l.classList.add('shake'); }
}

function resolve(ok, exp, customTitle, alreadyPenalized){
  if(run.keyHandler){ document.removeEventListener('keydown', run.keyHandler); run.keyHandler=null; }
  run.answered++;
  let gained = 0;
  if(ok){ run.correct++; gained = 100 + timeBonus(); run.score += gained; sfx.ok(); }
  else { if(!alreadyPenalized) loseLife(); sfx.bad(); }
  document.querySelector('.score').textContent = run.score+' pts';
  const last = run.r === run.m.rounds.length-1, dead = run.lives<=0;
  document.getElementById('fb').innerHTML = `
    <div class="feedback ${ok?'ok':'no'} fade">
      <span class="big">${ok?'✅':'⚠️'}</span>
      <div><b>${customTitle || (ok?`¡Correcto! +${gained} pts`:'No era esa')}</b>${esc(exp)}</div>
    </div>
    <div class="next-row"><button class="btn ${ok?'navy':''}" id="nextBtn">${dead?'Ver resultado':last?'Terminar misión':'Siguiente ➜'}</button></div>`;
  const nb = document.getElementById('nextBtn'); nb.focus({preventScroll:true});
  nb.scrollIntoView({behavior:'smooth',block:'nearest'});
  nb.onclick = () => {
    if(dead) return endMission(false);
    if(last) return endMission(true);
    run.r++; renderRound();
  };
}

function endMission(passed){
  stopTimer();
  if(run.keyHandler){ document.removeEventListener('keydown', run.keyHandler); run.keyHandler=null; }
  const {m,i,score,correct} = run, total = m.rounds.length;
  const pct = correct/total;
  const stars = passed ? (pct>=.9?3:pct>=.7?2:1) : 0;
  let newRank = null;
  if(passed){
    const before = rankOf(totalXP()).name;
    const prev = save.progress[m.id] || {best:0,stars:0};
    save.progress[m.id] = { best:Math.max(prev.best,score), stars:Math.max(prev.stars,stars) };
    player().updated = Date.now();
    submitScore();
    persist();
    const after = rankOf(totalXP()).name; if(after!==before) newRank = after;
    sfx.win();
  }
  const next = MISSIONS[i+1];
  $app.innerHTML = `
  <section class="card result fade">
    <div class="medal">${passed?SVG.medal:SVG.siren.replace('<svg','<svg width="110" height="110"')}</div>
    <span class="tag">${passed?'Misión superada':'Misión no superada'}</span>
    <h2 style="margin-top:10px">${passed?`¡Bien, ${esc(save.name)}!`:'Te quedaste sin vidas'}</h2>
    <div class="big-stars">${starsHTML(stars)}</div>
    ${newRank?`<p style="font-weight:700;color:var(--red)">🎖️ ¡Nuevo rango: ${newRank}!</p>`:''}
    ${passed?`<p class="pos-line">🏆 Estás en el puesto <b>#${positionOf(db.current)}</b> de ${ranking().filter(r=>r.xp>0).length} en el ranking</p>`:''}
    <div class="stats">
      <div><b>${score}</b><small>Puntos</small></div>
      <div><b>${correct}/${total}</b><small>Aciertos</small></div>
      <div><b>${run.lives}</b><small>Vidas restantes</small></div>
    </div>
    <div class="keypoints"><h3>📌 Para recordar</h3><ul>${m.key.map(k=>`<li>${esc(k)}</li>`).join('')}</ul></div>
    <div class="row-btns">
      <button class="btn secondary" id="retryBtn">Reintentar</button>
      <button class="btn secondary" id="mapBtn">Tablero</button>
      ${passed ? `<button class="btn secondary" id="shareBtn">📤 Compartir</button>`:''}
      ${passed && next ? `<button class="btn" id="nextMBtn">Misión ${i+2}: ${next.title} ➜</button>` : ''}
      ${passed && !next && MISSIONS.every(x=>save.progress[x.id]) ? `<button class="btn" id="certBtn2">Ver certificado 🎓</button>`:''}
    </div>
  </section>`;
  document.getElementById('retryBtn').onclick = ()=>startMission(i);
  document.getElementById('mapBtn').onclick = showMap;
  const sh = document.getElementById('shareBtn'); if(sh) sh.onclick = share;
  const nm = document.getElementById('nextMBtn'); if(nm) nm.onclick = ()=>startMission(i+1);
  const cb = document.getElementById('certBtn2'); if(cb) cb.onclick = showCert;
  updateTop();
}

function showCert(){
  const xp = totalXP(), r = rankOf(xp);
  const stars = MISSIONS.reduce((a,m)=>a+(save.progress[m.id]?.stars||0),0);
  const date = new Date().toLocaleDateString('es-AR',{day:'numeric',month:'long',year:'numeric'});
  $app.innerHTML = `
  <section class="card cert fade">
    <img src="assets/logo.svg" alt="Logo Código Rojo">
    <div class="tag" style="margin-top:10px">Certificado de participación</div>
    <p>Se certifica que</p>
    <div class="who">${esc(save.name)}</div>
    <p>completó las seis misiones del simulador <b>Código Rojo · Brigada de Enfermería</b> sobre riesgo eléctrico, incendios y evacuación hospitalaria, alcanzando el rango de</p>
    <h2 style="color:var(--navy);margin-top:6px">${r.emoji} ${r.name}</h2>
    <div class="meta">
      <div><b>${xp.toLocaleString('es-AR')}</b>XP totales</div>
      <div><b>${stars}/18</b>Estrellas</div>
      <div><b>#${positionOf(db.current)}</b>Puesto en el ranking</div>
      <div><b>${date}</b>Fecha</div>
    </div>
  </section>
  <div class="row-btns">
    <button class="btn secondary" id="mapBtn">Tablero</button>
    <button class="btn navy" id="printBtn">Imprimir / guardar PDF</button>
    <button class="btn" id="shareCert">📤 Compartir</button>
    <button class="btn secondary" id="resetBtn">Reiniciar progreso</button>
  </div>`;
  document.getElementById('mapBtn').onclick = showMap;
  document.getElementById('printBtn').onclick = () => window.print();
  document.getElementById('shareCert').onclick = share;
  document.getElementById('resetBtn').onclick = () => {
    if(document.getElementById('resetBtn').dataset.sure){ player().progress = {}; persist(); showMap(); }
    else { document.getElementById('resetBtn').dataset.sure='1'; document.getElementById('resetBtn').textContent='Tocá de nuevo para confirmar'; }
  };
}

/* ---------- App instalable ---------- */
if('serviceWorker' in navigator && location.protocol.startsWith('http')){
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(()=>{}));
}
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; const b=document.getElementById('installBtn'); if(b) b.hidden=false; });

/* ---------- Arranque ---------- */
document.getElementById('homeBtn').onclick = () => save.name ? showMap() : showIntro();
document.getElementById('installBtn').onclick = async () => { if(!installEvt) return; installEvt.prompt(); await installEvt.userChoice; installEvt=null; document.getElementById('installBtn').hidden=true; };
document.getElementById('soundBtn').onclick = () => { save.sound = !save.sound; persist(); updateTop(); sfx.click(); };
updateTop();
save.name ? showMap() : showIntro();
})();
