// Todos los textos viven aquí. Lo que está entre [CORCHETES] es un marcador para tus textos reales.
// Los textos de "mecánica de juego" (rondas, narrador) son míos: edítalos libremente.

export const content = {
  meta: {
    eyebrow: "Navidad",
    title: "Revancha",
    titleEm: "nupcial",
  },

  intro: {
    narrator:
      "El Atardecer ganó la batalla nupcial. El Amanecer lleva semanas sin aceptarlo, así que hoy hay revancha.",
    note: "Son tres rondas cortas y no se puede perder.",
    button: "Aceptar la revancha",
  },

  hud: { round: "Ronda", of: "de 3" },

  timing: {
    title: "Reflejos",
    hint: "Toca cuando la barra esté dentro de la zona marcada.",
    button: "¡Ahora!",
    start: "Ronda uno: reflejos. Respira, Amanecer.",
    miss: [
      "Casi. La zona crece un poco, que nadie se entere.",
      "Eso fue un empate técnico. Te agrando la zona.",
      "El árbitro (yo) decide que la zona es más grande de lo que parecía.",
    ],
    hit: "Perfecto. Primer punto para el Amanecer.",
  },

  taunt: {
    title: "Rage",
    hint: "Arma tu insulto. Elige una pieza de cada columna.",
    target: "el Atardecer",
    launch: "Lanzar",
    placeholder: "Tu insulto aparecerá aquí…",
    start: "Ronda dos: insulto. Que el enemigo se entere.",
    slots: [
      {
        label: "Apertura",
        options: ["Escúchame bien, Atardecer:", "Con todo respeto,", "Un consejo gratis:"],
      },
      {
        label: "Golpe",
        options: [
          "tu estrategia es una vela en medio de un huracán",
          "tu plan tiene más huecos que un queso de dibujos animados",
          "juegas como quien lanza hechizos con los ojos cerrados",
        ],
      },
      {
        label: "Remate",
        options: [
          "y aun así te sientes el MVP.",
          "así que retírate del mapa con dignidad.",
          "pero tranquilo, yo te enseño a perder bonito.",
        ],
      },
    ],
    reaction: "Impacto crítico. El Atardecer sobrevivirá, pero con el orgullo hecho polvo.",
  },

  charge: {
    title: "Amanecer",
    hint: "Mantén pulsado hasta que el cielo cambie.",
    label: "Mantén",
    start: "Ronda tres: la última. Aquí se decide quién manda en el cielo.",
    midway: ["Ya se nota algo de luz.", "Casi. No sueltes."],
    release: ["Soltaste. La luz se asusta.", "Otra vez, sin miedo."],
    done: "Revancha ganada. Esta vez el cielo es tuyo.",
  },

  reveal: {
    narrator: "Atardecer y amanecer: el mismo cielo, a distinta hora.",
    caption: "Sylas y Minako · Ilustración de @PAT_HAYD",
    alt: "Ilustración de Sylas y Minako bailando, tomados de la mano y mejilla con mejilla.",
    missing: "[PON AQUÍ LA ILUSTRACIÓN] assets/img/ilustracion.jpg (o .webp)",
    button: "Abrir la carta",
  },

  letter: {
    salutation: "Mi amanecer,",
    // Cada párrafo: si "text" está vacío se muestra el marcador con la idea de estructura.
    paragraphs: [
      {
        hint: "Las tardes juntos.",
        text: "Nos conocemos desde hace poco y, aun así, las tardes ya tienen un lugar al que llegar. Para alguien que se despide con el sol, eso no es poca cosa.",
      },
      {
        hint: "Cómo es ella.",
        text: "Me gusta cómo eres. Calmada casi siempre, hasta que alguien se cruza en tu mapa y salen los insultos. Dulce, un poco caprichosa y bastante tentadora. Me gustan todas esas versiones, y no tengo intención de elegir una.",
      },
      {
        hint: "Conversar con ella.",
        text: "Podría debatir contigo durante horas y no cansarme. No sé en qué momento hablar contigo pasó a ser algo que espero, pero ahí está, y me hace bien.",
      },
      {
        hint: "Sin presión, a su ritmo.",
        text: "No te prometo cosas enormes. Estamos empezando y quiero que lo que venga llegue a su ritmo, sin apuro. Solo quiero seguir encontrándote en las tardes, seguir conociéndote y ver qué cielo nos sale.",
      },
      {
        hint: "Cierre con humor.",
        text: "Feliz Navidad, mi amanecer. No tienes que responder nada. Solo quería que supieras que me alegra haberte encontrado, y que esta revancha, aunque la hayas ganado tú, la gané un poco yo también.",
      },
    ],
    signature: "Tu atardecer",
    skip: "Mostrar todo",
    replay: "Jugar de nuevo",
    markerLabel: "Escribe aquí",
    footnote: "Sin presión: esto no pide respuesta.",
  },
};
