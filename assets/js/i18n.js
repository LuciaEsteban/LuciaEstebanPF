/**
 * Bilingual content (English / Spanish) for the cover-letter site.
 *
 * Every user-facing string lives here so the whole site can be
 * translated from one place. Elements in index.html are tagged with
 * `data-i18n="path.to.key"` (text content) or
 * `data-i18n-attr="attr:path.to.key"` (an attribute value).
 * See assets/js/main.js for how these are applied.
 */
window.TRANSLATIONS = {
  en: {
    meta: {
      title: "Cover letter of Lucía Esteban",
      description:
        "Lucía Esteban Peña: organized, detail-oriented, a team player and open to new fields.",
    },
    skipLink: "Skip to main content",
    nav: {
      expertise: "About me",
      ecosystem: "What I can do",
      horizons: "What I'm looking for",
      ai: "AI",
      journey: "Background",
      contact: "Contact",
      langToggleLabel: "Switch language",
      themeToggleLabel: "Toggle dark mode",
    },
    hero: {
      eyebrow: "Cover letter",
      name: "Lucía Esteban Peña",
      role: "",
      tagline:
        "I'm organized and detail-oriented, and I enjoy being part of a team. I currently work at a consulting firm and I'm looking for a new challenge where I can <strong>keep learning and do my best work</strong>.",
      badgeRemote: "Remote or hybrid preferred",
      ctaPrimary: "Get to know me",
      ctaSecondary: "Let's talk",
      photoAlt: "Portrait of Lucía Esteban Peña",
      scrollHint: "Scroll to explore",
    },
    expertise: {
      eyebrow: "About me",
      title: "How I work",
      intro: "What I'm like to work with.",
      items: {
        balance: { title: "Team player", body: "I get on well with people and value a good atmosphere at work. I have settled into every team quickly, and I'm just as comfortable working on my own when needed." },
        organized: { title: "Organized", body: "I keep track of deadlines, break work into smaller tasks and set priorities so nothing slips through the cracks. When there's no time for detailed planning, I still get things done." },
        adapt: { title: "Adaptable", body: "Change doesn't put me off. I quickly get used to new tools, colleagues and ways of working." },
        communication: { title: "Good with people", body: "I'm sociable and enjoy working with people. I also have experience working with clients." },
        detail: { title: "Detail-oriented", body: "I like to do things properly, so I check my work carefully before I call it finished." },
        learn: { title: "Eager to learn", body: "I enjoy learning, which is why I'm still studying alongside my job." },
      },
    },
    ecosystem: {
      eyebrow: "Experience",
      title: "What I can do",
      introBeforeDuration: "I have been working as a Microsoft Dynamics 365 Business Central developer for ",
      introAfterDuration:
        ". Business Central is an ERP system: software that brings a company's day-to-day operations together, from sales and purchasing to invoicing, projects, human resources and accounting. Working with it has given me a basic knowledge of those areas and of how they connect, and I'd be happy to build on that and specialize further if a role calls for it. My current job is in programming, but that isn't all I can do.",
      work: {
        title: "Some of the things I have done",
        items: [
          "New projects, re-implementations, go-lives and incidents",
          "Data migrations",
          "Development of a project management module",
          "HR, project and invoicing APIs",
          "Delivery note and sales reports",
          "Work with accounting entries and journals (basic level)",
          "Electronic invoicing",
          "Payment due dates",
        ],
      },
      core: {
        title: "What I work with",
        items: ["Programming", "Working with data", "Data import and export", "Reports (RDLC, Excel)", "ERP and business processes", "APIs", "SQL", "Excel", "Docker", "Git"],
      },
      professional: {
        title: "What I enjoy most",
        items: ["Solving problems", "Organizing and planning", "Learning new skills"],
      },
      additional: {
        title: "Training",
        items: ["Java", "HTML / CSS", "C (fundamentals)", "Python (fundamentals)"],
      },
      languages: {
        title: "Languages",
        items: ["Spanish (native)", "English (fluent, B2-C1)"],
        note: "I'm happy to take an official C1 exam if needed.",
      },
    },
    experience: {
      years_one: "{n} year",
      years_other: "{n} years",
      months_one: "{n} month",
      months_other: "{n} months",
      lessThanAMonth: "less than a month",
      conjunction: "and",
    },
    horizons: {
      eyebrow: "Next step",
      title: "What I'm looking for",
      intro:
        "I'm currently employed and want to keep working, but I'd like to broaden my experience in a new environment where I can put my knowledge to use and keep learning. I prefer remote or hybrid work, although I'm open to other options.",
      sectorsTitle: "Fields I'm especially interested in",
      sectors: ["Data management", "Administration", "Art", "Artificial intelligence"],
      open: "That said, <strong>I'm open to any field</strong>. I enjoy exploring new areas.",
    },
    ai: {
      eyebrow: "Looking ahead",
      title: "AI in my work",
      intro:
        "I believe AI is a great tool when you know how to use it and, above all, when to use it. I use it every day to support my programming and data work, but <strong>I always review the results and make the final call</strong>. It doesn't replace my knowledge or judgment, which is why I keep studying.",
    },
    journey: {
      eyebrow: "Journey",
      title: "Experience & education",
      intro: "My background so far.",
      items: {
        hospitality: {
          tag: "Professional",
          title: "Hospitality",
          body: "My first job, where I learned how to look after customers.",
        },
        electronics: {
          tag: "Education (partial, not completed)",
          title: "Electronics and Industrial Automation Engineering",
          meta: "Partial studies, not completed: 2 years of study, Universidad Politécnica de Alcalá",
          body: "This is where my path into software development began.",
        },
        dam: {
          tag: "Education",
          title: "Higher Vocational Diploma in Cross-Platform Application Development (DAM)",
          meta: "Completed",
          body: "Vocational qualification in software development.",
        },
        professional: {
          tag: "Professional (in progress)",
          role: "Business Central developer",
          companyFallback: "At a consultancy, with Microsoft Dynamics 365 Business Central",
          versions: "Multiple projects and clients at the same time",
          since: "{year} to present",
        },
        unir: {
          tag: "Education (in progress)",
          title: "Bachelor's Degree in Computer Engineering, UNIR",
          body: "An online degree I study alongside my job.",
        },
      },
    },
    beyond: {
      eyebrow: "Beyond work",
      title: "My creative side",
      body:
        "Music is my favorite way to spend my free time. I love singing and playing the guitar, and I also enjoy drawing, reading and video games. I think that creativity carries over into my work and helps me see things from a different angle.",
      body2:
        "To me, art is something human. That's why I use AI to help with code and data, but never to create art.",
      photoAlt: "Mountain lake at sunset",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's talk",
      intro:
        "If you think I could be a good fit for your team, get in touch. I'd love to hear from you.",
      email: "Email",
      linkedin: "LinkedIn",
      cv: "Download CV",
      emailUnavailable: "Email coming soon",
      linkedinUnavailable: "LinkedIn coming soon",
      cvUnavailable: "CV coming soon",
      form: {
        title: "Send me a message",
        name: "Name",
        email: "Email",
        company: "Company (optional)",
        message: "Message",
        send: "Send message",
        sending: "Sending…",
        success: "Thank you, your message has been sent. I'll get back to you soon.",
        mailto: "Your email app should open with the message ready to send.",
        error: "The message could not be sent. Please try again or contact me directly by email.",
        missing: "Please fill in your name, email and message.",
        invalidEmail: "Please enter a valid email address.",
        subject: "Cover letter contact",
      },
      backToTop: "Back to top",
    },
    footer: {
      rights: "All rights reserved.",
      builtWith: "Designed and developed by Lucía Esteban.",
    },
  },

  es: {
    meta: {
      title: "Carta de presentación de Lucía Esteban",
      description:
        "Carta de presentación de Lucía Esteban Peña. Organizada, cuidadosa con los detalles, integrada en el equipo y abierta a nuevos ámbitos.",
    },
    skipLink: "Ir al contenido principal",
    nav: {
      expertise: "Cómo soy",
      ecosystem: "Qué sé hacer",
      horizons: "Qué busco",
      ai: "IA",
      journey: "Trayectoria",
      contact: "Contacto",
      langToggleLabel: "Cambiar idioma",
      themeToggleLabel: "Cambiar a modo oscuro",
    },
    hero: {
      eyebrow: "Carta de presentación",
      name: "Lucía Esteban Peña",
      role: "",
      tagline:
        "Soy organizada, detallista y me gusta trabajar en equipo. Actualmente estoy trabajando en una consultoría y busco un nuevo reto en el que <strong>seguir aprendiendo y aportar lo mejor de mí</strong>.",
      badgeRemote: "Preferencia: remoto o híbrido",
      ctaPrimary: "Conóceme",
      ctaSecondary: "Hablemos",
      photoAlt: "Fotografía de retrato de Lucía Esteban Peña",
      scrollHint: "Desplázate para explorar",
    },
    expertise: {
      eyebrow: "Cómo soy",
      title: "Cómo trabajo",
      intro: "Así soy en el día a día.",
      items: {
        balance: { title: "En equipo", body: "Me llevo bien con la gente y me gusta que haya buen ambiente. En los sitios donde he trabajado me he sentido parte del equipo muy pronto, y también sé avanzar por mi cuenta cuando hace falta." },
        organized: { title: "Organizada", body: "Me gusta organizarme. Apunto los plazos, divido el trabajo en tareas más pequeñas y marco las prioridades para que no se me pase nada. Y cuando no hay tiempo para ser tan minuciosa, también sé desenvolverme." },
        adapt: { title: "Me adapto bien", body: "Los cambios no me asustan. Me acostumbro pronto a nuevas herramientas, compañeros y formas de trabajar." },
        communication: { title: "Trato con las personas", body: "Soy sociable y disfruto del trato con la gente. Además, tengo experiencia tratando con clientes." },
        detail: { title: "Detallista", body: "Me gusta que las cosas queden bien hechas, así que reviso mi trabajo con cuidado antes de darlo por terminado." },
        learn: { title: "Ganas de aprender", body: "Disfruto aprendiendo cosas nuevas. Por eso sigo estudiando mientras trabajo." },
      },
    },
    ecosystem: {
      eyebrow: "Experiencia",
      title: "Qué sé hacer",
      introBeforeDuration: "Sigo trabajando y llevo ",
      introAfterDuration:
        " como desarrolladora de Microsoft Dynamics 365 Business Central, un ERP: el programa con el que una empresa gestiona su funcionamiento interno en un solo sitio, desde las ventas y las compras hasta la facturación, los proyectos, el personal y la contabilidad. Trabajar con él me ha dado conocimientos básicos de esas áreas y de cómo se conectan, y me gustaría seguir aprendiendo y especializarme si el puesto lo requiere. Ahora mismo mi trabajo es la programación, pero eso no limita lo que puedo hacer.",
      work: {
        title: "Algunas cosas que he hecho",
        items: [
          "Proyectos nuevos, reimplantaciones, arranques e incidencias",
          "Migración de datos",
          "Desarrollo de un módulo de gestión de proyectos",
          "APIs de RR. HH., proyectos y facturación",
          "Informes de albaranes y ventas",
          "Trabajo con movimientos y diarios contables (nivel básico)",
          "Facturación electrónica",
          "Vencimientos de pago",
        ],
      },
      core: {
        title: "Lo que manejo",
        items: ["Programación", "Trabajo con datos", "Importación y exportación de datos", "Informes (RDLC, Excel)", "ERP y procesos de empresa", "APIs", "SQL", "Excel", "Docker", "Git"],
      },
      professional: {
        title: "Lo que más disfruto",
        items: ["Resolver problemas", "Organizar y planificar", "Adquirir nuevas habilidades"],
      },
      additional: {
        title: "Formación",
        items: ["Java", "HTML / CSS", "Nociones de C", "Nociones de Python"],
      },
      languages: {
        title: "Idiomas",
        items: ["Español (nativo)", "Inglés (fluido, B2-C1)"],
        note: "Si fuera necesario, estoy dispuesta a obtener el título oficial de C1.",
      },
    },
    experience: {
      years_one: "{n} año",
      years_other: "{n} años",
      months_one: "{n} mes",
      months_other: "{n} meses",
      lessThanAMonth: "menos de un mes",
      conjunction: "y",
    },
    horizons: {
      eyebrow: "El siguiente paso",
      title: "Qué busco",
      intro:
        "Actualmente sigo trabajando y quiero seguir haciéndolo, pero me gustaría conocer otros entornos y ampliar mi experiencia, en un lugar donde aportar lo que sé y seguir aprendiendo. Me siento más cómoda en remoto o en híbrido, aunque estoy abierta a valorar otras opciones.",
      sectorsTitle: "Ámbitos que me llaman especialmente la atención",
      sectors: ["Manejo de datos", "Administración", "Arte", "Inteligencia artificial"],
      open: "Aun así, <strong>estoy abierta a cualquier ámbito</strong>. Me gusta descubrir mundos nuevos.",
    },
    ai: {
      eyebrow: "Mirando al futuro",
      title: "La IA en mi trabajo",
      intro:
        "Creo que la IA puede ser una gran herramienta si se sabe usar y, sobre todo, si se sabe cuándo usarla. En mi trabajo la utilizo todos los días como apoyo en la programación y en la gestión de datos, pero <strong>siempre soy yo quien decide y revisa el resultado</strong>. No sustituye lo que sé ni mi propio criterio, y por eso sigo formándome.",
    },
    journey: {
      eyebrow: "Trayectoria",
      title: "Experiencia y formación",
      intro: "Mi recorrido hasta hoy.",
      items: {
        hospitality: {
          tag: "Profesional",
          title: "Hostelería",
          body: "Mi primer trabajo, donde aprendí a tratar con clientes.",
        },
        electronics: {
          tag: "Formación (parcial, sin finalizar)",
          title: "Ingeniería Electrónica Automática Industrial",
          meta: "Estudios parciales, sin finalizar: 2 años cursados, Universidad Politécnica de Alcalá",
          body: "Fue mi punto de partida hacia el desarrollo de software.",
        },
        dam: {
          tag: "Formación",
          title: "Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)",
          meta: "Completado",
          body: "Ciclo Formativo de Grado Superior en desarrollo de software.",
        },
        professional: {
          tag: "Profesional (en curso)",
          role: "Desarrolladora de Business Central",
          companyFallback: "En una consultora, con Microsoft Dynamics 365 Business Central",
          versions: "Varios proyectos y clientes a la vez",
          since: "Desde {year} hasta la actualidad",
        },
        unir: {
          tag: "Formación (en curso)",
          title: "Ingeniería Informática, UNIR",
          body: "Grado online que compagino con el trabajo.",
        },
      },
    },
    beyond: {
      eyebrow: "Más allá del trabajo",
      title: "Mi lado creativo",
      body:
        "En mi tiempo libre, lo que más disfruto es la música. Me encanta cantar y tocar la guitarra, y también me gusta dibujar, leer y jugar a videojuegos. Creo que esa parte creativa me acompaña en el trabajo y me ayuda a ver las cosas desde otro punto de vista.",
      body2:
        "Para mí, el arte pertenece al ser humano. Por eso uso la IA como apoyo cuando programo o trabajo con datos, pero nunca para crear arte.",
      photoAlt: "Lago de montaña al atardecer",
    },
    contact: {
      eyebrow: "Contacto",
      title: "Hablemos",
      intro:
        "Si crees que puedo encajar en tu equipo, escríbeme. Estaré encantada de conocerte.",
      email: "Email",
      linkedin: "LinkedIn",
      cv: "Descargar CV",
      emailUnavailable: "Email próximamente",
      linkedinUnavailable: "LinkedIn próximamente",
      cvUnavailable: "CV próximamente",
      form: {
        title: "Envíame un mensaje",
        name: "Nombre",
        email: "Email",
        company: "Empresa (opcional)",
        message: "Mensaje",
        send: "Enviar mensaje",
        sending: "Enviando…",
        success: "Gracias, tu mensaje se ha enviado correctamente. Te responderé lo antes posible.",
        mailto: "Se abrirá tu aplicación de correo con el mensaje listo para enviar.",
        error: "No se ha podido enviar el mensaje. Inténtalo de nuevo o contáctame directamente por email.",
        missing: "Por favor, rellena tu nombre, email y mensaje.",
        invalidEmail: "Por favor, introduce un email válido.",
        subject: "Contacto desde la carta de presentación",
      },
      backToTop: "Volver arriba",
    },
    footer: {
      rights: "Todos los derechos reservados.",
      builtWith: "Diseñada y desarrollada por Lucía Esteban.",
    },
  },
};
