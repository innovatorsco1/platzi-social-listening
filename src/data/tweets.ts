export interface Tweet {
  id: string;
  username: string;
  displayName: string;
  text: string;
  date: string;
  url: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  category: string;
  suggestedResponse?: string;
  requiresAttention: boolean;
}

export const tweets: Tweet[] = [
  {
    id: "2042582403865096433",
    username: "Alexand59894016",
    displayName: "Alexander Tejedor",
    text: "¡Aprobé el Curso de Fundamentos de Python en @Platzi! #NuncaParesDeAprender",
    date: "2026-04-10T12:36:09Z",
    url: "https://x.com/Alexand59894016/status/2042582403865096433",
    sentiment: "positive",
    category: "Logro/Certificación",
    requiresAttention: false
  },
  {
    id: "2042553219952304172",
    username: "AlbaniCorona",
    displayName: "Albani Corona",
    text: "@platzi me resulta imposible enviar los videos de las clases al chromecast de la tele, alguna solución para esto? En ninguna tv me funciona.",
    date: "2026-04-10T10:40:11Z",
    url: "https://x.com/AlbaniCorona/status/2042553219952304172",
    sentiment: "negative",
    category: "Problema técnico",
    suggestedResponse: "Hola @AlbaniCorona 👋 Lamentamos que estés teniendo problemas con Chromecast. Te recomendamos: 1) Verificar que tu dispositivo y TV estén en la misma red WiFi, 2) Actualizar la app de Platzi, 3) Intentar desde el navegador Chrome. Si persiste, escríbenos a soporte@platzi.com con los detalles de tu dispositivo. ¡Queremos ayudarte! 💚",
    requiresAttention: true
  },
  {
    id: "2042467635179278635",
    username: "AguaV17",
    displayName: "Valentina",
    text: "@VillotasN @platzi Ponte a chambear 🙈❤️",
    date: "2026-04-10T05:00:06Z",
    url: "https://x.com/AguaV17/status/2042467635179278635",
    sentiment: "neutral",
    category: "Conversación casual",
    requiresAttention: false
  },
  {
    id: "2042388722180603997",
    username: "Ederramirez87",
    displayName: "Eder Ramirez",
    text: "¡Aprobé el Curso de Inglés Intermedio B1: Expresiones de Tiempo y Cantidad en @Platzi! #NuncaParesDeAprender",
    date: "2026-04-09T23:46:31Z",
    url: "https://x.com/Ederramirez87/status/2042388722180603997",
    sentiment: "positive",
    category: "Logro/Certificación",
    requiresAttention: false
  },
  {
    id: "2042354122800738667",
    username: "telebunker_",
    displayName: "telebunker",
    text: "La Alcaldía de Panamá lanzó Nexus Lab, una plataforma gratuita que otorgará más de 1,500 becas de @platzi una de las mayores plataformas de educación en línea en Latinoamérica, para que jóvenes se capaciten en tecnología y tengan más oportunidades de empleo.",
    date: "2026-04-09T21:29:02Z",
    url: "https://x.com/telebunker_/status/2042354122800738667",
    sentiment: "positive",
    category: "Mención institucional/Alianza",
    requiresAttention: false
  },
  {
    id: "2042272667328291159",
    username: "hugotom",
    displayName: "SpiderCode",
    text: "@platzi Hola 👋. Consulta ¿todos los cursos de Platzi que salen al aire se llegan a ubicar en una Ruta de alguna escuela? Si después ya no logro en los carruseles miniaturas del Home cómo ubicarlos.",
    date: "2026-04-09T16:05:22Z",
    url: "https://x.com/hugotom/status/2042272667328291159",
    sentiment: "neutral",
    category: "Pregunta",
    suggestedResponse: "¡Hola @hugotom! 👋 Excelente pregunta. Sí, todos los cursos se organizan en Rutas y Escuelas. Para encontrar un curso específico: 1) Usa el buscador en la parte superior, 2) Explora las Escuelas en el menú lateral, 3) Revisa la sección 'Todos los cursos'. Si buscas uno en particular, ¡cuéntanos cuál y te ayudamos! 🚀",
    requiresAttention: true
  },
  {
    id: "2042269404017115244",
    username: "neftalizamorai",
    displayName: "Neftali Zamora 🇵🇦",
    text: "Gran paso de la @Panamaalcaldia con las becas de @platzi. Formar en habilidades que el mercado mundial valora y paga bien, le abre las puertas a jóvenes que buscan empleos. Buena alianza @Mayer y @freddier.",
    date: "2026-04-09T15:52:24Z",
    url: "https://x.com/neftalizamorai/status/2042269404017115244",
    sentiment: "positive",
    category: "Reconocimiento/Alianza",
    requiresAttention: false
  },
  {
    id: "2042237830399701425",
    username: "profetaloco",
    displayName: "JuliánPérez.Co",
    text: "Aprobé el Curso Profesional de Arquitectura de Software en @Platzi! #NuncaParesDeAprender",
    date: "2026-04-09T13:46:56Z",
    url: "https://x.com/profetaloco/status/2042237830399701425",
    sentiment: "positive",
    category: "Logro/Certificación",
    requiresAttention: false
  },
  {
    id: "2042226242003382668",
    username: "UncutDev",
    displayName: "UncutDev",
    text: "@platzi Todo depende de los libros que leas. La acción de leer cualquier libro no te hace más inteligente. Una persona que solo haya leído el Quijote y lo haya analizado e interpretado correctamente, es mucho más inteligente que alguien que leyó todos los libros de Harry Potter o GoT.",
    date: "2026-04-09T13:00:53Z",
    url: "https://x.com/UncutDev/status/2042226242003382668",
    sentiment: "neutral",
    category: "Opinión/Debate",
    requiresAttention: false
  },
  {
    id: "2042097770887061528",
    username: "alexand41405834",
    displayName: "alexander moreno",
    text: "@platzi Pero uno ya con 47 años de edad puede generar esa misma firmeza cognitiva y ser igual de competitivo a los demás jóvenes menores de 40 años?",
    date: "2026-04-09T04:30:23Z",
    url: "https://x.com/alexand41405834/status/2042097770887061528",
    sentiment: "neutral",
    category: "Pregunta",
    suggestedResponse: "¡Claro que sí @alexand41405834! 💪 La neuroplasticidad no tiene fecha de vencimiento. Muchos estudiantes de Platzi mayores de 45 años han logrado cambiar de carrera, conseguir mejores empleos y hasta emprender. La clave está en la constancia. ¿Te gustaría conocer historias de estudiantes que lo han logrado? #NuncaParesDeAprender",
    requiresAttention: true
  },
  {
    id: "2042067760465711231",
    username: "FranciscoJGuzma",
    displayName: "Francisco Javier",
    text: "Aprobé el Curso de SQL y MySQL en @platzi #NuncaParesDeAprender",
    date: "2026-04-09T02:31:08Z",
    url: "https://x.com/FranciscoJGuzma/status/2042067760465711231",
    sentiment: "positive",
    category: "Logro/Certificación",
    requiresAttention: false
  },
  {
    id: "2042065623723758006",
    username: "alexabelonix",
    displayName: "Alexa Web3",
    text: "@CoachAlejoLara @freddier @platzi this is clean.",
    date: "2026-04-09T02:22:39Z",
    url: "https://x.com/alexabelonix/status/2042065623723758006",
    sentiment: "positive",
    category: "Aprobación",
    requiresAttention: false
  },
  {
    id: "2042062789544394795",
    username: "CoachAlejoLara",
    displayName: "Alejandro Lara",
    text: "@freddier tengo 17 años de experiencia como desarrollador cobol para el sector bancario. En este momento se desarrolla en vscode y tenemos copilot y se versiona en github. Que ruta de @platzi me podría recomendar para actualizarme como desarrollador de software?",
    date: "2026-04-09T02:11:23Z",
    url: "https://x.com/CoachAlejoLara/status/2042062789544394795",
    sentiment: "neutral",
    category: "Pregunta",
    suggestedResponse: "¡Hola @CoachAlejoLara! 🚀 Con tu experiencia en COBOL y sector bancario, te recomendamos: 1) Escuela de JavaScript/TypeScript para modernizar tus skills, 2) Escuela de Backend con Python o Node.js, 3) Curso de Arquitectura de Software. Tu experiencia en sistemas críticos es muy valiosa. ¿Te interesa cloud computing también? ¡Azure y AWS son muy usados en banca!",
    requiresAttention: true
  },
  {
    id: "2042055663702909319",
    username: "JaredRodrO",
    displayName: "Jared Alejandro Rodríguez Olvera",
    text: "¡Aprobé el Curso de Introducción a Ciberseguridad: Prevención de Ataques Informáticos en @Platzi! #NuncaParesDeAprender",
    date: "2026-04-09T01:43:04Z",
    url: "https://x.com/JaredRodrO/status/2042055663702909319",
    sentiment: "positive",
    category: "Logro/Certificación",
    requiresAttention: false
  },
  {
    id: "2042022452306252188",
    username: "LimonRip",
    displayName: "NeoSapiens",
    text: "@elonmusk @jeffbezos @billgates @google @jameswebb_nasa @nasa @spacex @xai @freddier @platzi *Si es posible* @rosich13 (musaImaginaria)",
    date: "2026-04-08T23:31:06Z",
    url: "https://x.com/LimonRip/status/2042022452306252188",
    sentiment: "neutral",
    category: "Spam/Menciones múltiples",
    requiresAttention: false
  },
  {
    id: "2041921660459348320",
    username: "aebs",
    displayName: "Aarón Barraza",
    text: "Diablos, se me pasó la @platzi week",
    date: "2026-04-08T16:50:35Z",
    url: "https://x.com/aebs/status/2041921660459348320",
    sentiment: "negative",
    category: "Frustración leve",
    suggestedResponse: "¡Hey @aebs! 😅 No te preocupes, la Platzi Week regresará. Mientras tanto, recuerda que con tu suscripción tienes acceso a +1000 cursos todos los días. ¿Hay algún tema que quieras aprender? ¡Te ayudamos a encontrar el curso perfecto! 💚",
    requiresAttention: true
  },
  {
    id: "2041754154129928224",
    username: "torcdotdev",
    displayName: "torc.dev",
    text: "@talentrepublic_ @platzi We couldn't agree more!",
    date: "2026-04-08T05:44:58Z",
    url: "https://x.com/torcdotdev/status/2041754154129928224",
    sentiment: "positive",
    category: "Aprobación",
    requiresAttention: false
  },
  {
    id: "2041746161539719600",
    username: "LimonRip",
    displayName: "NeoSapiens",
    text: "@freddier @platzi un ABRAZO ENORME a los creadores del curso de astrofisica y a FREDDIER que no tiene idea de rol que ejerce desde las oficinas de mi cuenta.",
    date: "2026-04-08T05:13:13Z",
    url: "https://x.com/LimonRip/status/2041746161539719600",
    sentiment: "positive",
    category: "Agradecimiento",
    requiresAttention: false
  },
  {
    id: "2041726256191037486",
    username: "talentrepublic_",
    displayName: "Talent Network",
    text: "En entrevista, Arturo Portillo, Director de Estrategia en @platzi, habló sobre un reto que hoy nos atraviesa a todos: el conocimiento cambia, evoluciona y caduca a gran velocidad.",
    date: "2026-04-08T03:54:07Z",
    url: "https://x.com/talentrepublic_/status/2041726256191037486",
    sentiment: "neutral",
    category: "Mención en medios",
    requiresAttention: false
  },
  {
    id: "2041722472412672283",
    username: "Isaacmartiubeda",
    displayName: "Isaac Marti",
    text: "Reto #8 Continuo aprendiendo por pasión y para mejorar mis habilidades en inteligencia artificial con el reto de vibe coding de @platzi. En esta ocasión, el reto consistió en transformar una imagen tomada con mi celular en una sesión de fotos profesional de manera creativa.",
    date: "2026-04-08T03:39:05Z",
    url: "https://x.com/Isaacmartiubeda/status/2041722472412672283",
    sentiment: "positive",
    category: "Participación en reto",
    requiresAttention: false
  },
  {
    id: "2041719763294937493",
    username: "mrgomezsv",
    displayName: "Mario Roberto",
    text: "Sin querer se me renovo @platzi fue una sorpresa ya que no queria renovar porque estoy pasando por mal momento economíco y ese dinero lo destinaría para gastos médicos... pero no cancele la renovación y ni modo ya se hizo el cobro",
    date: "2026-04-08T03:28:19Z",
    url: "https://x.com/mrgomezsv/status/2041719763294937493",
    sentiment: "negative",
    category: "Problema de facturación",
    suggestedResponse: "Hola @mrgomezsv 😔 Lamentamos mucho esta situación. Entendemos lo difícil que puede ser un momento económico complicado. Por favor escríbenos a soporte@platzi.com con tu correo de cuenta y el detalle del cobro. Nuestro equipo revisará tu caso para encontrar la mejor solución. Estamos aquí para ayudarte. 💚",
    requiresAttention: true
  },
  {
    id: "2041607649964265750",
    username: "lortbyron",
    displayName: "Lortbyron",
    text: "@platzi Play it here ↓ Remix it. Break it. Make it weirder.",
    date: "2026-04-07T20:02:49Z",
    url: "https://x.com/lortbyron/status/2041607649964265750",
    sentiment: "positive",
    category: "Contenido creativo",
    requiresAttention: false
  },
  {
    id: "2041606984139731261",
    username: "lortbyron",
    displayName: "Lortbyron",
    text: "Vibe #18 — From a prompt to @platzi Conf. Today I built an interactive campaign landing page for the Vibecoders League semifinal. Two modes: ⚡ Vibe Coder 🥊 Fighter Mode. Retro arcade energy, motion UI, bilingual support and a narrative funnel designed to guide users to vote.",
    date: "2026-04-07T20:00:10Z",
    url: "https://x.com/lortbyron/status/2041606984139731261",
    sentiment: "positive",
    category: "Participación en evento",
    requiresAttention: false
  },
  {
    id: "2041402227101700427",
    username: "giron_renato",
    displayName: "Renato Giron",
    text: "@platzi Le pedi a claude que me haga una ruta para aprender a crear asistentes Rag multimodal. Esta correcta? 🙋‍♂️",
    date: "2026-04-07T06:26:33Z",
    url: "https://x.com/giron_renato/status/2041402227101700427",
    sentiment: "neutral",
    category: "Pregunta",
    suggestedResponse: "¡Hola @giron_renato! 🤖 Qué bueno que estés explorando RAG multimodal. En Platzi tenemos cursos de LangChain, OpenAI API y procesamiento de datos que complementan perfecto esa ruta. ¿Te gustaría que te compartamos nuestra ruta oficial de IA Generativa? Podemos comparar y darte el mejor camino. 🚀",
    requiresAttention: true
  },
  {
    id: "2041283158407020957",
    username: "Innovacion_SV",
    displayName: "Secretaría de Innovación",
    text: "15 minutos al día pueden hacer la diferencia. 🧠 Aprendé algo nuevo con @platzi.🚀 Inscribite y empezá a aprender desde cualquier lugar.",
    date: "2026-04-06T22:33:24Z",
    url: "https://x.com/Innovacion_SV/status/2041283158407020957",
    sentiment: "positive",
    category: "Mención institucional",
    requiresAttention: false
  },
  {
    id: "2041222260061528486",
    username: "sebasmarciales",
    displayName: "Sebastian Marciales",
    text: "@eduar_lalin @freddier @platzi Cuesta 65.000 en cualquier librería más el envío. Si lo compras como una inversión para ti, vale cada centavo",
    date: "2026-04-06T18:31:25Z",
    url: "https://x.com/sebasmarciales/status/2041222260061528486",
    sentiment: "positive",
    category: "Recomendación",
    requiresAttention: false
  },
  {
    id: "2041214094473085030",
    username: "eduar_lalin",
    displayName: "lalin",
    text: "@sebasmarciales @freddier @platzi Hola qué tal buen día me lo puedes regalar ?!",
    date: "2026-04-06T17:58:58Z",
    url: "https://x.com/eduar_lalin/status/2041214094473085030",
    sentiment: "neutral",
    category: "Conversación casual",
    requiresAttention: false
  },
  {
    id: "2041211940886716719",
    username: "joaquinandres83",
    displayName: "Joaquin Esteban",
    text: "@cronauta1 @freddier @platzi Huuu nos cuentas después que tal es el libro, gracias!",
    date: "2026-04-06T17:50:25Z",
    url: "https://x.com/joaquinandres83/status/2041211940886716719",
    sentiment: "positive",
    category: "Interés en contenido",
    requiresAttention: false
  },
  {
    id: "2041211829280469302",
    username: "JosueTHFC",
    displayName: "Josué medina",
    text: "@platzi si pago el plan basic puedo tener acceso a todos los curso sin limite?",
    date: "2026-04-06T17:49:58Z",
    url: "https://x.com/JosueTHFC/status/2041211829280469302",
    sentiment: "neutral",
    category: "Pregunta de pricing",
    suggestedResponse: "¡Hola @JosueTHFC! 👋 Con el Plan Basic tienes acceso a cursos seleccionados. Para acceso ilimitado a +1000 cursos, el Plan Expert o Expert+ es ideal. Revisa todos los beneficios en platzi.com/precios. ¿Tienes alguna otra pregunta? ¡Estamos para ayudarte! 💚",
    requiresAttention: true
  },
  {
    id: "2041193355120345208",
    username: "sebasmarciales",
    displayName: "Sebastian Marciales",
    text: "Estoy leyendo \"Control\" de @freddier (CEO de @platzi) y todavía no lo termino… pero ya compré otra copia para regalar. Ese tipo de libro que te hace pensar: \"esto debería leerlo la gente que quiero\". 📚",
    date: "2026-04-06T16:36:34Z",
    url: "https://x.com/sebasmarciales/status/2041193355120345208",
    sentiment: "positive",
    category: "Recomendación",
    requiresAttention: false
  },
  {
    id: "2041184100854178301",
    username: "Ripp519291110",
    displayName: "Rick",
    text: "@Epifania2030 @platzi Para mí lo mejor es Udemy o para temas de datos Dataquest y Datacamp.",
    date: "2026-04-06T15:59:47Z",
    url: "https://x.com/Ripp519291110/status/2041184100854178301",
    sentiment: "negative",
    category: "Mención de competencia",
    suggestedResponse: "¡Hola @Ripp519291110! Gracias por compartir tu perspectiva. Cada plataforma tiene sus fortalezas. En Platzi nos enfocamos en rutas de aprendizaje estructuradas con proyectos reales y una comunidad activa de +5M estudiantes. ¿Has probado nuestros cursos de Data Science recientemente? ¡Han evolucionado mucho! 🚀",
    requiresAttention: true
  },
  {
    id: "2041138518454378561",
    username: "Epifania2030",
    displayName: "Trinadora",
    text: "@Lunas_Fan_1 @platzi Muchas gracias",
    date: "2026-04-06T12:58:39Z",
    url: "https://x.com/Epifania2030/status/2041138518454378561",
    sentiment: "positive",
    category: "Agradecimiento",
    requiresAttention: false
  },
  {
    id: "2041138428125823009",
    username: "Epifania2030",
    displayName: "Trinadora",
    text: "@D1Lover4ever @platzi Sí, deben evaluar otras opciones.",
    date: "2026-04-06T12:58:18Z",
    url: "https://x.com/Epifania2030/status/2041138428125823009",
    sentiment: "negative",
    category: "Opinión negativa",
    requiresAttention: true
  },
  {
    id: "2041042396960424419",
    username: "issaiarm",
    displayName: "Isaiah",
    text: "Hoy volví a @platzi voy a entrarle a la escuela de AI Data Science 💪🏼🥳",
    date: "2026-04-06T06:36:42Z",
    url: "https://x.com/issaiarm/status/2041042396960424419",
    sentiment: "positive",
    category: "Regreso/Motivación",
    requiresAttention: false
  },
  {
    id: "2041039345176776988",
    username: "freddier",
    displayName: "Freddy Vega",
    text: "@sr_caonabo @platzi Revisaremos",
    date: "2026-04-06T06:24:35Z",
    url: "https://x.com/freddier/status/2041039345176776988",
    sentiment: "neutral",
    category: "Respuesta oficial",
    requiresAttention: false
  },
  {
    id: "2041011415255830574",
    username: "D1Lover4ever",
    displayName: "Skywito",
    text: "@Epifania2030 @platzi son re intensos con el plan anual, creo que tendrían mas chances con planes mensual el cual yo tomaría porque anual es una mentira, los gyms fueran de lo mas exitosos si no tuvieran politicas de clausulas de permanencia lo mas sabroso y beneficioso",
    date: "2026-04-06T04:33:36Z",
    url: "https://x.com/D1Lover4ever/status/2041011415255830574",
    sentiment: "negative",
    category: "Queja de pricing",
    suggestedResponse: "¡Hola @D1Lover4ever! 👋 Entendemos tu punto. El plan anual ofrece el mejor precio por mes, pero sabemos que no es para todos. Tenemos opciones de pago mensual también. ¿Te gustaría que te expliquemos las diferentes opciones disponibles? Queremos que encuentres el plan que mejor se adapte a ti. 💚",
    requiresAttention: true
  },
  {
    id: "2040990333375254729",
    username: "Epifania2030",
    displayName: "Trinadora",
    text: "@Jhon_MorenoV @platzi A mí me gustó, creo que es útil, tomé varios cursos sobre SEO y marketing y fueron aplicables en mi vida laboral.",
    date: "2026-04-06T03:09:49Z",
    url: "https://x.com/Epifania2030/status/2040990333375254729",
    sentiment: "positive",
    category: "Recomendación",
    requiresAttention: false
  },
  {
    id: "2040988793931534603",
    username: "Jhon_MorenoV",
    displayName: "Jhon Moreno",
    text: "@Epifania2030 @platzi ¿Qué tan bien te ha ido con Platzi? ¿Lo recomiendas?",
    date: "2026-04-06T03:03:42Z",
    url: "https://x.com/Jhon_MorenoV/status/2040988793931534603",
    sentiment: "neutral",
    category: "Pregunta",
    requiresAttention: false
  },
  {
    id: "2040979939223052426",
    username: "grok",
    displayName: "Grok",
    text: "@tzmachado @andresacosta01 @freddier @platzi @elonmusk Ask Grok está disponible actualmente solo para suscriptores Premium y Premium+.",
    date: "2026-04-06T02:28:31Z",
    url: "https://x.com/grok/status/2040979939223052426",
    sentiment: "neutral",
    category: "Bot/Automatizado",
    requiresAttention: false
  }
];

// Funciones de utilidad para análisis
export const getSentimentStats = () => {
  const stats = {
    positive: tweets.filter(t => t.sentiment === 'positive').length,
    negative: tweets.filter(t => t.sentiment === 'negative').length,
    neutral: tweets.filter(t => t.sentiment === 'neutral').length,
    total: tweets.length
  };
  return stats;
};

export const getRequiresAttention = () => {
  return tweets.filter(t => t.requiresAttention);
};

export const getTweetsByDate = () => {
  const dateMap: Record<string, { positive: number; negative: number; neutral: number }> = {};
  
  tweets.forEach(tweet => {
    const date = tweet.date.split('T')[0];
    if (!dateMap[date]) {
      dateMap[date] = { positive: 0, negative: 0, neutral: 0 };
    }
    dateMap[date][tweet.sentiment]++;
  });
  
  return Object.entries(dateMap)
    .map(([date, counts]) => ({
      date,
      ...counts,
      total: counts.positive + counts.negative + counts.neutral
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
};

export const getCategoryStats = () => {
  const categoryMap: Record<string, number> = {};
  
  tweets.forEach(tweet => {
    if (!categoryMap[tweet.category]) {
      categoryMap[tweet.category] = 0;
    }
    categoryMap[tweet.category]++;
  });
  
  return Object.entries(categoryMap)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};

export const reportMetadata = {
  generatedAt: "2026-04-10T09:45:00-05:00",
  periodStart: "2026-04-06",
  periodEnd: "2026-04-10",
  totalTweets: tweets.length,
  source: "Twitter/X API - @platzi mentions"
};
