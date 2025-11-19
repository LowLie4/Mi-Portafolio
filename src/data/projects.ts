

export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  githubUrl: string;
  demoUrl?: string;
  image?: string;
  technologies?: string[];
}

export const projects: Project[] = [
  {
    id: '1',
    slug: 'escape-from-uda',
    title: 'Escape from UdA (VR)',
    description: 'Videojuego de realidad virtual inmersivo desarrollado como Trabajo de Fin de Grado (Matrícula de Honor).',
    longDescription: `
      Escape from UdA es una experiencia de realidad virtual desarrollada en Unity 3D. El proyecto fue galardonado con Matrícula de Honor.
      
      El juego sitúa al jugador en un entorno universitario virtual del cual debe escapar resolviendo puzles y desafíos lógicos.
      
      Características principales:
      - Mecánicas de juego avanzadas en C# (física, interacciones, lógica).
      - Diseño de entornos 3D detallados y optimizados para VR.
      - Publicado en SideQuest.
      - Sistema de progresión y narrativa envolvente.
    `,
    tags: ['Unity 3D', 'C#', 'VR', 'Game Dev'],
    githubUrl: 'https://github.com/LowLie4/Escape-From-UdA',
    demoUrl: 'https://sidequestvr.com', // Assuming SideQuest link based on description, or leave generic
    technologies: ['Unity 2021+', 'C#', 'XR Interaction Toolkit', 'Blender'],
  },
  {
    id: '2',
    slug: 'web-project-blog',
    title: 'Escape from UdA Blog',
    description: 'Plataforma web completa para la comunidad del juego, con gestión de usuarios y noticias.',
    longDescription: `
      Aplicación web diseñada como complemento para el ecosistema "Escape from UdA". Sirve como blog oficial y plataforma de gestión.
      
      Funcionalidades:
      - Área de usuario con autenticación.
      - Gestión de contenido (Blog) y noticias.
      - API RESTful para integración con otras plataformas.
      - Panel de administración.
      
      Este proyecto demuestra la capacidad de crear sistemas full-stack integrados.
    `,
    tags: ['Web Dev', 'Full Stack', 'API REST', 'Auth'],
    githubUrl: 'https://github.com/LowLie4/WebProject',
    technologies: ['HTML/CSS', 'JavaScript/TypeScript', 'SQL', 'REST API'],
  },
  {
    id: '3',
    slug: 'flutter-app',
    title: 'Escape from UdA Mobile',
    description: 'Aplicación móvil multiplataforma desarrollada en Flutter para acceder al ecosistema del juego.',
    longDescription: `
      Versión móvil del ecosistema "Escape from UdA", permitiendo a los usuarios mantenerse conectados desde cualquier lugar.
      
      Desarrollada con Flutter, ofrece una experiencia nativa tanto en iOS como en Android con una única base de código.
      
      Características:
      - Interfaz de usuario adaptativa y moderna.
      - Consumo de API RESTful para sincronización de datos.
      - Gestión de perfil de usuario y visualización de noticias.
    `,
    tags: ['Flutter', 'Dart', 'Mobile', 'iOS/Android'],
    githubUrl: 'https://github.com/LowLie4/Flutter-App',
    technologies: ['Flutter', 'Dart', 'Material Design', 'HTTP Client'],
  },
  {
    id: '4',
    slug: 'discord-music-bot',
    title: 'Discord Music Bot',
    description: 'Bot de música avanzado para Discord con panel de control web y soporte para múltiples fuentes.',
    longDescription: `
      Un bot de Discord robusto diseñado para la reproducción de música de alta calidad.
      
      Incluye características avanzadas como búsqueda por nombre o enlace, soporte para playlists de Spotify y YouTube, y un modo de radio 24/7.
      
      Aspectos técnicos destacados:
      - Panel de control web para gestión de reproducción.
      - Integración con FFmpeg para procesamiento de audio.
      - Despliegue contenerizado con Docker.
      - Arquitectura modular y escalable.
    `,
    tags: ['Node.js', 'Discord.js', 'Docker', 'FFmpeg'],
    githubUrl: 'https://github.com/LowLie4/DiscordMusicBot',
    technologies: ['Node.js', 'Discord.js', 'Docker', 'FFmpeg', 'YouTube-DL'],
  }
];
