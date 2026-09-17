'use client';

import { createContext, ReactNode, useContext, useEffect, useSyncExternalStore } from 'react';

export type Language = 'es' | 'en';

const translations = {
  es: {
    nav: {
      about: 'Nosotros',
      events: 'Eventos',
      journals: 'Revistas',
      join: 'Únete',
      submit: 'Enviar artículo',
      signIn: 'Iniciar sesión',
    },
    footer: {
      rights: 'Todos los derechos reservados.',
      description: 'Dedicada al progreso científico, la instrumentación en salud y la educación astronómica.',
    },
    language: 'Idioma',
    home: {
      tagline: 'Asociación de Ciencia, Tecnología y Humanidades. Conectamos investigación avanzada en tecnologías de la salud, instrumentación y astronomía observacional.',
      discover: 'Conoce STHAC', journal: 'Revista de acceso abierto', pillars: 'Pilares fundamentales', mission: 'Nuestra misión',
      missionText: 'Promover la colaboración interdisciplinaria entre la ingeniería, las ciencias naturales y las humanidades. Nos enfocamos en implementaciones reales para la monitorización de la salud, el diagnóstico fisiológico y la detección astronómica avanzada.',
      vision: 'Nuestra visión', visionText: 'Ser un referente académico y tecnológico que fomente el intercambio abierto de conocimiento, la revisión rigurosa por pares y la divulgación accesible mediante publicaciones especializadas y congresos académicos.',
      events: 'Eventos y congresos académicos', venue: 'Sede', call: 'Convocatoria de artículos abierta', callText: 'Envía tus artículos de investigación original para evaluación por nuestro comité científico. Los artículos aceptados se publican en nuestros volúmenes indexados de acceso abierto.', submit: 'Enviar manuscrito',
      annual: 'Congreso anual de ciencia y tecnología de la salud 2026', annualText: 'Intercambio de investigaciones actuales en instrumentación biomédica, ingeniería óptica y aplicaciones informáticas.', colloquium: 'Coloquio: Fronteras de la astronomía observacional', colloquiumText: 'Debates sobre observación estelar, calibración de instrumentos y divulgación académica.',
    },
    about: {
      title: 'Sobre STHAC', subtitle: 'Asociación de Ciencia, Tecnología y Humanidades', astronomy: 'Instrumentación astronómica', astronomyText: 'Diseñamos, evaluamos y mantenemos sistemas ópticos y hardware electroóptico para la astronomía observacional. Nuestras iniciativas conectan el análisis computacional con la calibración de sensores físicos para mejorar la precisión en la captura de datos.', focus: 'Áreas de enfoque', astronomyFocus: 'Adquisición espectral, alineación óptica, soporte para observatorios digitales y procesamiento de imágenes celestes.', health: 'Ciencias de la salud y tecnología biomédica', healthText: 'Conectamos la ingeniería aplicada con el diagnóstico médico. Desarrollamos hardware sensorial accesible, herramientas de procesamiento de señales en tiempo real e instrumentos analíticos para profesionales de la salud.', healthFocus: 'Biosensores electroquímicos, sistemas integrados de monitorización fisiológica e instrumentación para diagnóstico neuromuscular.', community: 'Comunidad académica interdisciplinaria', communityText: 'Nuestra red reúne a docentes, investigadores y estudiantes activos de instituciones importantes, incluida la UAM Azcapotzalco, para promover la investigación, la publicación académica y la ciencia abierta.',
    },
    eventsPage: { title: 'Próximos congresos y eventos', subtitle: 'Explora nuestras conferencias académicas y fechas límite de registro.', location: 'Ubicación', details: 'Ver detalles del programa', healthTitle: 'Congreso internacional de tecnología de la salud 2026', healthText: 'Presentaciones de artículos, conferencias magistrales sobre sensores biomédicos y paneles de instrumentación fisiológica.', astronomyTitle: 'Coloquio: Fronteras de la astronomía observacional', astronomyText: 'Debates sobre instrumentos ópticos, planetarios digitales y procesamiento morfológico de imágenes.' },
    join: { title: 'Únete a STHAC', subtitle: 'Solicita tu membresía, colabora como revisor por pares o regístrate en las próximas actividades de congresos.', thanks: '¡Gracias por tu interés! Nuestro comité académico se pondrá en contacto contigo pronto.', name: 'Nombre completo', email: 'Correo electrónico', institution: 'Institución / Universidad', research: 'Área de investigación', message: 'Mensaje o declaración de investigación', submit: 'Enviar solicitud', institutionPlaceholder: 'p. ej. UAM Azcapotzalco', researchPlaceholder: 'p. ej. Óptica, tecnología biomédica, astronomía' },
    journals: { title: 'Repositorio de acceso abierto', subtitle: 'Busca artículos revisados por pares por volumen, tema o autor. Todas las publicaciones se distribuyen bajo licencias de acceso abierto.', searchLabel: 'Buscar por volumen (p. ej. VOL-2026-01)', search: 'Buscar', volume: 'Volumen', article: 'Título del artículo', authors: 'Autores', date: 'Fecha', access: 'Acceso', download: 'Descargar PDF', articleOne: 'Diseño y calibración de sensores ópticos para observatorios digitales', articleTwo: 'Evaluación cuantitativa del tono muscular mediante microcontroladores integrados', authorsOne: 'F. Tavera y cols.', authorsTwo: 'Grupo de trabajo de investigación en tecnología biomédica' },
    signIn: { title: 'Iniciar sesión', subtitle: 'Accede a la plataforma STHAC', email: 'Correo electrónico', password: 'Contraseña', submit: 'Iniciar sesión', loading: 'Cargando...', noAccount: '¿No tienes una cuenta?', register: 'Regístrate aquí', invalid: 'Correo electrónico o contraseña no válidos. Inténtalo de nuevo.', missingProfile: 'No se encontró el perfil del usuario en la base de datos.' },
    papers: { dashboard: 'Panel del autor', new: 'Enviar nuevo manuscrito', history: 'Mis envíos', title: 'Título', date: 'Fecha', status: 'Estado', empty: 'No se encontraron envíos.', recent: 'Reciente', pending: 'pendiente', underReview: 'en revisión', accepted: 'aceptado', rejected: 'rechazado' },
    submit: { title: 'Título del artículo', abstract: 'Resumen', upload: 'Subir archivo PDF', selected: 'Seleccionado', submit: 'Enviar manuscrito', signedIn: 'Debes iniciar sesión para enviar un artículo.', attach: 'Adjunta un documento PDF.', success: '¡Manuscrito enviado correctamente!', failure: 'No se pudo subir el manuscrito. Revisa la red o los permisos.' },
    admin: { title: 'Panel de revisión de manuscritos (administración)', article: 'Título', author: 'Autor', status: 'Estado', document: 'Documento', actions: 'Acciones', empty: 'No se encontraron envíos.', view: 'Ver PDF', noFile: 'Sin archivo', accept: 'Aceptar', reject: 'Rechazar' },
  },
  en: {
    nav: {
      about: 'About',
      events: 'Events',
      journals: 'Journals',
      join: 'Join Us',
      submit: 'Submit Paper',
      signIn: 'Sign In',
    },
    footer: {
      rights: 'All rights reserved.',
      description: 'Dedicated to scientific progress, health instrumentation, and astronomy education.',
    },
    language: 'Language',
    home: {
      tagline: 'Science, Technology and Humanities Association. Bridging advanced research in health technologies, instrumentation, and observational astronomy.',
      discover: 'Discover STHAC', journal: 'Open Access Journal', pillars: 'Core Pillars', mission: 'Our Mission',
      missionText: 'To promote interdisciplinary collaboration across engineering, natural sciences, and the humanities. We focus on real-world implementations that address health monitoring, physiological diagnostics, and advanced astronomical sensing.',
      vision: 'Our Vision', visionText: 'To stand as an academic and technological beacon fostering open knowledge exchange, rigorous peer review, and accessible dissemination through specialized publications and academic congresses.',
      events: 'Academic Events & Congresses', venue: 'Venue', call: 'Call for Papers Open', callText: 'Submit your original research articles for evaluation by our scientific committee. Accepted papers are published in our indexed Open Access volumes.', submit: 'Submit Your Manuscript',
      annual: 'Annual Congress on Science and Health Tech 2026', annualText: 'Exchange of modern research in biomedical instrumentation, optical engineering, and computing applications.', colloquium: 'Colloquium: Frontiers in Observational Astronomy', colloquiumText: 'Discussions on stellar observation, instrumentation calibration, and academic dissemination.',
    },
    about: {
      title: 'About STHAC', subtitle: 'Science, Technology and Humanities Association', astronomy: 'Astronomical Instrumentation', astronomyText: 'We design, evaluate, and maintain optical systems and electro-optical hardware for observational astronomy. Our initiatives bridge computational analysis with physical sensor calibration to improve accuracy in data capture.', focus: 'Focus areas', astronomyFocus: 'Spectral acquisition, optical alignment, digital observatory support, and celestial image processing.', health: 'Health Sciences & Biomedical Tech', healthText: 'Connecting applied engineering with medical diagnostics. We develop accessible sensory hardware, real-time signal processing tools, and analytical instruments designed for healthcare professionals.', healthFocus: 'Electrochemical biosensors, embedded physiological monitoring systems, and neuromuscular diagnostic instrumentation.', community: 'Interdisciplinary Academic Community', communityText: 'Our network brings together active faculty members, researchers, and students from major institutions—including UAM Azcapotzalco—promoting research, scholarly publication, and open science.',
    },
    eventsPage: { title: 'Upcoming Congresses & Events', subtitle: 'Explore our academic conferences and registration deadlines.', location: 'Location', details: 'View Program Details', healthTitle: 'International Congress on Health Tech 2026', healthText: 'Paper presentations, keynote lectures on biomedical sensors, and physiological instrumentation panels.', astronomyTitle: 'Colloquium: Frontiers in Observational Astronomy', astronomyText: 'Discussions on optical instruments, digital planetariums, and image morphology processing.' },
    join: { title: 'Join STHAC', subtitle: 'Apply for association membership, collaborate as a peer reviewer, or register for upcoming congress activities.', thanks: 'Thank you for your interest! Our academic committee will contact you soon.', name: 'Full Name', email: 'Email Address', institution: 'Institution / University', research: 'Research Area', message: 'Message or Research Statement', submit: 'Submit Application', institutionPlaceholder: 'e.g. UAM Azcapotzalco', researchPlaceholder: 'e.g. Optics, Biomedical Tech, Astronomy' },
    journals: { title: 'Open Access Repository', subtitle: 'Search peer-reviewed papers by volume number, topic, or author. All publications are released under Open Access licenses.', searchLabel: 'Search by Volume (e.g. VOL-2026-01)', search: 'Search', volume: 'Volume', article: 'Article Title', authors: 'Authors', date: 'Date', access: 'Access', download: 'Download PDF', articleOne: 'Design and Calibration of Optical Sensors for Digital Observatories', articleTwo: 'Quantitative Evaluation of Muscle Tone Using Embedded Microcontrollers', authorsOne: 'F. Tavera, et al.', authorsTwo: 'Research Working Group in Biomedical Tech' },
    signIn: { title: 'Sign In', subtitle: 'Access the STHAC Platform', email: 'Email Address', password: 'Password', submit: 'Sign In', loading: 'Loading...', noAccount: "Don't have an account?", register: 'Register here', invalid: 'Invalid email or password. Please try again.', missingProfile: 'User profile not found in database.' },
    papers: { dashboard: 'Author Dashboard', new: 'Submit New Manuscript', history: 'My Submissions', title: 'Title', date: 'Date', status: 'Status', empty: 'No submissions found.', recent: 'Recent', pending: 'pending', underReview: 'under review', accepted: 'accepted', rejected: 'rejected' },
    submit: { title: 'Paper Title', abstract: 'Abstract', upload: 'Upload PDF File', selected: 'Selected', submit: 'Submit Manuscript', signedIn: 'You must be signed in to submit a paper.', attach: 'Please attach a PDF document.', success: 'Manuscript submitted successfully!', failure: 'Failed to upload manuscript. Check network or permissions.' },
    admin: { title: 'Manuscript Review Dashboard (Admin)', article: 'Title', author: 'Author', status: 'Status', document: 'Document', actions: 'Actions', empty: 'No submissions found.', view: 'View PDF', noFile: 'No file', accept: 'Accept', reject: 'Reject' },
  },
} as const;

type Translation = (typeof translations)[Language];

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translation;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const getStoredLanguage = (): Language => {
  const savedLanguage = window.localStorage.getItem('sthac-language');
  return savedLanguage === 'en' ? 'en' : 'es';
};

const subscribeToLanguage = (onStoreChange: () => void) => {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener('sthac-language-change', onStoreChange);

  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener('sthac-language-change', onStoreChange);
  };
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(subscribeToLanguage, getStoredLanguage, (): Language => 'es');

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (nextLanguage: Language) => {
    window.localStorage.setItem('sthac-language', nextLanguage);
    window.dispatchEvent(new Event('sthac-language-change'));
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }

  return context;
}