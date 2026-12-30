export default {
  meta: {
    description: 'Alejandro Fonseca Téllez, ingeniero multimedia. Videojuegos, web y experiencias inmersivas, optimizados y automatizados hasta el último detalle.'
  },
  nav: {
    label: 'Principal', home: 'Alejandro Fonseca Téllez, inicio', skip: 'Saltar al contenido',
    projects: 'Proyectos', about: 'Sobre mí', skills: 'Habilidades', stack: 'Tecnologías', contact: 'Contacto',
    openMenu: 'Abrir menú', closeMenu: 'Cerrar menú'
  },
  language: { label: 'Idioma', change: 'Cambiar idioma' },
  hero: {
    role: 'Ingeniero multimedia',
    intro: 'Creo videojuegos, sitios web y experiencias inmersivas que funcionan como un reloj: optimizados, automatizados y precisos hasta el último detalle.',
    traits: { perfectionist: 'Perfeccionista', calculated: 'Calculador', architecture: 'Enfocado en la arquitectura', detail: 'Obsesionado con los detalles' },
    seeProjects: 'Ver proyectos',
    watch: 'Un reloj que muestra tu hora local', watchCaption: 'Ajustado a tu hora local.',
    play: 'Activar animaciones', stop: 'Detener animaciones'
  },
  carousel: {
    type: 'carrusel', label: 'Proyectos seleccionados', project: 'Proyecto',
    previous: 'Proyecto anterior', next: 'Proyecto siguiente',
    pause: 'Pausar presentación', play: 'Reproducir presentación', count: '{n} de {total}'
  },
  filters: { all: 'Todos', category: 'Categoría de proyecto', branch: 'Área tecnológica' },
  projects: { title: 'Proyectos destacados', techs: 'Hecho con', skills: 'Habilidades aplicadas' },
  about: {
    title: 'Sobre mí',
    first: 'Soy ingeniero multimedia, un desarrollador guiado por la creatividad y la precisión técnica. Mi trabajo se ubica en la intersección entre el desarrollo de videojuegos, el desarrollo web y la ingeniería de software. Me encanta convertir conceptos complejos en experiencias interactivas y muy pulidas, ya sea programando mecánicas de juego inmersivas, creando sitios web fluidos o diseñando sistemas backend robustos.',
    second: 'Más allá de las líneas de código, valoro el equilibrio entre la tecnología y el arte. Me desenvuelvo muy bien en entornos colaborativos y exploro constantemente tecnologías emergentes para mantenerme a la vanguardia del desarrollo de productos digitales. Ya sea diseñando una interfaz adaptable, prototipando mecánicas de VR o entrenando redes neuronales, abordo cada proyecto con una curiosidad rigurosa y un alto estándar de calidad.'
  },
  skills: {
    title: 'Mis habilidades',
    optimization: { title: 'Optimización', desc: 'Mejoro el rendimiento y la eficiencia de código, juegos y aplicaciones.' },
    automation: { title: 'Automatización', desc: 'Convierto el trabajo repetitivo en herramientas y procesos que funcionan solos, siempre de la misma manera.' },
    detail: { title: 'Atención al detalle', desc: 'Pulido obsesivo: sigo refinando hasta que cada interacción, fotograma y caso límite se sienta bien.' },
    architecture: { title: 'Arquitectura de software', desc: 'Planifico estructuras modulares y mantenibles, con responsabilidades bien separadas, antes de la primera línea de código.' },
    decisions: { title: 'Decisiones calculadas', desc: 'Sopeso las alternativas con cuidado y mido antes de comprometerme con un enfoque.' },
    logic: { title: 'Gran capacidad lógica', desc: 'Resuelvo problemas complejos con un pensamiento analítico y lógico sólido.' },
    ownership: { title: 'Responsabilidad de principio a fin', desc: 'Llevo un proyecto desde el modelo de datos y el backend hasta una interfaz pulida y publicada.' },
    craft: { title: 'Trabajo interdisciplinario', desc: 'Uno la ingeniería con el 3D, el audio y el diseño para entregar experiencias completas y coherentes.' },
    leadership: { title: 'Liderazgo de equipos', desc: 'Coordino equipos de desarrollo pequeños, defino el alcance del trabajo y mantengo las entregas al día.' },
    learning: { title: 'Aprendizaje rápido', desc: 'Me adapto rápidamente a nuevas tecnologías, herramientas y lenguajes de programación.' }
  },
  techs: {
    title: 'Tecnologías', hint: 'Los puntajes son sobre 10. Selecciona una tecnología para ver dónde la uso.',
    empty: 'Aún no hay tecnologías registradas en esta área.', unused: 'Ningún proyecto mostrado aquí la usa todavía.',
    madeWith: 'Proyectos hechos con {tech}', score: '{n} de 10', projects: '{n} proyecto | {n} proyectos'
  },
  contact: {
    title: 'Trabajemos juntos',
    intro: '¿Tienes un proyecto en mente? Me encantaría colaborar contigo para crear experiencias digitales extraordinarias que marquen la diferencia.',
    emailMe: 'Escríbeme', quick: 'Contacto rápido', close: 'Cerrar',
    notReadyTitle: 'El formulario de mensajes se está configurando', notReady: 'Mientras tanto, usa uno de los enlaces a mis perfiles para contactarme.',
    sent: 'Mensaje enviado', thanks: 'Gracias, {name}. Te responderé a {email}.', another: 'Escribir otro mensaje',
    name: 'Nombre', email: 'Tu correo', project: 'Tipo de proyecto', optional: '(opcional)',
    projectHint: 'Videojuego, página web, app, AR/VR, audiovisual…', message: 'Mensaje',
    send: 'Enviar mensaje', sending: 'Enviando…',
    errors: {
      notConnected: 'El formulario de contacto aún no está conectado.',
      network: 'No se pudo enviar el mensaje. Revisa tu conexión e inténtalo de nuevo.',
      tooMany: 'Se enviaron demasiados mensajes hace un momento. Espera un minuto e inténtalo de nuevo.',
      rejected: 'El servicio de correo no aceptó el mensaje. Inténtalo de nuevo en un momento.'
    }
  },
  load: {
    retry: 'Intentar de nuevo',
    projects: { loading: 'Cargando proyectos…', error: 'No se pudieron cargar los proyectos.' },
    featured: { loading: 'Cargando proyectos destacados…', error: 'No se pudieron cargar los proyectos destacados.' },
    techs: { loading: 'Cargando tecnologías…', error: 'No se pudieron cargar las tecnologías.' },
    project: { loading: 'Cargando proyecto…', error: 'No se pudo cargar el proyecto.' }
  },
  detail: {
    missing: 'Proyecto no encontrado', seeAll: 'Ver todos los proyectos', back: 'Volver a proyectos',
    visit: 'Visitar proyecto', newTab: '(se abre en una pestaña nueva)', status: 'Estado: {status}',
    statuses: { Paused: 'En pausa', Finished: 'Terminado', Stopped: 'Detenido' },
    overview: 'Descripción del proyecto', contentsLabel: 'Detalles del proyecto', contents: 'Contenido',
    expand: 'Ampliar {title}', media: 'multimedia del proyecto', expandedMedia: 'Multimedia del proyecto ampliada', closeMedia: 'Cerrar multimedia',
    empty: 'Aún no hay información detallada de este proyecto.', cue: 'Mira cómo se construyó'
  },
  footer: 'Portafolio personal.'
}
