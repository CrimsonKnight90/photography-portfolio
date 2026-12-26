  // ---------- Datos de la vista previa (propuesta propia, sin precios de la referencia) ----------
  const WA_NUMBER = "5352727450";
  const SESIONES = {
    familia:    { label:"Niños y familia",
                  intro:"Una sesión para guardar la risa, los abrazos y esa conexión que solo existe en familia.\n\n**Incluye:**\n✓ Sesión en estudio o exterior\n✓ Fotografías digitales editadas\n✓ Participación de mamá, papá y hermanitos\n✓ Posibilidad de fotos junto a los abuelos\n\n**Precio especial:** a consultar\n\nReserva tu turno con un depósito y asegura tu fecha.\nCupos limitados por temporada." },
    maternidad: { label:"Maternidad",
                  intro:"Un recuerdo íntimo de la espera, con luz natural y un ritmo sin prisa.\n\n**Incluye:**\n✓ Sesión en estudio o exterior\n✓ Fotografías digitales editadas\n✓ Vestuario favorecedor recomendado\n✓ Espacio para incluir a la pareja\n\n**Precio especial:** a consultar\n\nReserva tu turno con un depósito y asegura tu fecha." },
    quinceanera:{ label:"Quinceañera",
                  intro:"Sus quince años merecen imágenes elegantes y atemporales.\n\n**Incluye:**\n✓ Locación a elegir (Matanzas, Varadero o La Habana)\n✓ Fotografías digitales editadas\n✓ Dirección sencilla durante la sesión\n✓ Posibilidad de set temático\n\n**Precio especial:** a consultar\n\nReserva tu turno con un depósito y asegura tu fecha." },
    boda:       { label:"Boda",
                  intro:"Cobertura natural y documental de tu gran día, tal como se sintió.\n\n**Incluye:**\n✓ Acompañamiento de los momentos reales\n✓ Fotografías digitales editadas\n✓ Sesión de pareja en locación\n✓ Galería digital ordenada por momentos\n\n**Precio especial:** a consultar\n\nCuéntanos la fecha y coordinamos los detalles." },
    retrato:    { label:"Retratos",
                  intro:"Un retrato que cuenta quién eres: ideal para perfil, trabajo y marca personal.\n\n**Incluye:**\n✓ Dirección sencilla de pose y expresión\n✓ Fotografías digitales editadas\n✓ Asesoría de vestuario\n\n**Precio especial:** a consultar\n\nReserva tu turno con un depósito y asegura tu fecha." }
  };
  const OFERTAS_3 = [
    { name:"Esencial", detail:"Sesión breve · fotografías digitales editadas · un cambio de vestuario" },
    { name:"Completa", detail:"Sesión extendida · más fotografías editadas · más sets y vestuarios" },
    { name:"Premium",  detail:"Experiencia completa · amplia selección · varios sets y vestuarios" }
  ];
  const LEGAL = "Algunos aspectos a conocer:\n\n• En los días siguientes a la sesión recibirás una galería con la preselección de fotografías sin editar, para que elijas tus favoritas.\n\n• El plazo máximo de entrega se cuenta a partir del día en que confirmes tu selección. Las impresiones dependen del taller de impresión.\n\n• Se entregan únicamente las fotografías editadas incluidas en tu oferta. Cada foto extra editada tiene un costo adicional.\n\n• El pago se realiza en efectivo o por Zelle.\n\n• Para reservar tu turno se abona un depósito, que se descuenta del total el día de la sesión. Si deseas cancelar, hazlo con al menos 7 días de antelación.\n\n• Los detalles (lugar, hora y vestuario) se coordinan personalmente después de la reserva.";

  // ---------- Datos REALES de la cliente (Áurea) — reemplazan los de la vista previa ----------
  const INFANTIL = ["familia", "madres-hijas", "ninos", "anitos"];
  for (const k of Object.keys(SESIONES)) delete SESIONES[k];
  SESIONES.boda = { label: "Bodas", intro: "**Ofertas de Bodas**\n\n**Oferta 1 — $120 USD**\n✓ 10 fotos digitales\n✓ 1 ampliación 12x18″\n✓ Maquillaje y peinado profesional incluidos\n✓ Estudio · 2 cambios de vestuario (1 del estudio y 1 del cliente)\n\n**Oferta 2 — $190 USD**\n✓ Álbum personalizado 8x10″ con 15 fotos\n✓ 1 ampliación 12x18″\n✓ Maquillaje y peinado profesional incluidos\n✓ Estudio y exteriores · 2 cambios de vestuario\n✓ Video del making off de la sesión de regalo\n\n**Oferta 3 — $250 USD**\n✓ Photobook 8x10″ con 20 fotos\n✓ 1 ampliación 12x18″\n✓ Maquillaje y peinado profesional incluidos\n✓ Estudio y exteriores · 2 cambios de vestuario\n✓ Video del making off de la sesión de regalo\n\nLa cita se agenda con $30 USD (ver aspectos a conocer)." };
  SESIONES.quinceanera = { label: "Quinceañeras", intro: "**Ofertas de Quinceañeras**\n\n**Oferta 1 — $90 USD**\n✓ 15 fotos digitales\n✓ Ampliación 12x18″ de regalo\n✓ Maquillaje y peinado profesional\n✓ 3 vestuarios: 1 traje y 2 cambios en tendencia\n✓ Locación: estudio o exteriores\n\n**Oferta 2 — $180 USD**\n✓ Álbum 8x10″ de 20 fotos\n✓ Ampliación 12x18″ de regalo\n✓ Maquillaje y peinado profesional\n✓ 4 vestuarios: 2 trajes y 2 cambios en tendencia\n✓ Locación: estudio o exteriores\n\n**Oferta 3 — $290 USD**\n✓ Photobook 8x12″ de 20 fotos\n✓ Revista 8x12″ con 10 fotos\n✓ Ampliación 20x24″ de regalo\n✓ Maquillaje y peinado profesional asistido\n✓ 6 vestuarios: 3 trajes y 3 cambios en tendencia\n✓ Locación: estudio y exteriores\n\n**Golden Exclusive — $380 USD**\n✓ Photobook 12x16″ de 25 fotos con caja de protección\n✓ Revista 8x12″ con 15 fotos\n✓ Lienzo enmarcado de 32x42″\n✓ Maquillaje y peinado profesional asistido\n✓ 8 vestuarios: 3 trajes, 3 cambios en tendencia y 2 artísticos\n✓ Regalo Sorpresa\n✓ Locación: estudio y exteriores" };
  SESIONES.maternidad = { label: "Embarazadas", intro: "**Ofertas para embarazadas**\n\n**Oferta 1 — $25 USD** · 5 fotos digitales en estudio · 1 vestuario · maquillaje y peinado\n**Oferta 2 — $35 USD** · 10 fotos digitales · 2 vestuarios · ampliación 12x18″ de regalo\n**Oferta 3 — $55 USD** · 15 fotos impresas 6x8″ · 3 vestuarios · ampliación de regalo\n\nLos bebés de 2 a 11 meses comparten estas mismas ofertas. Para recién nacidos, elige «Newborn»." };
  SESIONES.newborn = { label: "Newborn (recién nacidos)", intro: "**Ofertas Newborn**\n\n**Oferta 1 — $25 USD** · 5 fotos digitales en estudio · solo el bebé · ampliación de regalo\n**Oferta 2 — $45 USD** · 10 fotos impresas 6x8″ con los padres · vestuario para mamá incluido\n**Oferta 3 — $70 USD** · Photobook 8x12″ de 20 fotos con los padres · vestuario para mamá incluido" };
  SESIONES.familia = { label: "Familiares", intro: "**Ofertas Familiares** (hasta 4 personas)\n\n**Digitales — $30 USD** · 5 fotos digitales · 1 vestuario · maquillaje y peinado para mamá y niña grande · ampliación 12x18″ de regalo · estudio\n**Impresas — $50 USD** · 10 fotos impresas 6x8″ · 2 vestuarios · escenografía · ampliación de regalo · estudio o exteriores\n\nTambién hay ofertas de Niños solos, Madres e hijas y Para añitos." };
  SESIONES["madres-hijas"] = { label: "Madres e hijas", intro: "**Ofertas Madres e hijas**\n\n**Digitales — $45 USD** · 10 fotos digitales · 2 vestuarios exclusivos · maquillaje y peinado para madre e hija · ampliación de regalo\n**Impresas — $65 USD** · 15 fotos impresas 6x8″ · 3 vestuarios exclusivos y accesorios · ampliación de regalo" };
  SESIONES.ninos = { label: "Niños solos", intro: "**Ofertas Niños solos**\n\n**Digitales — $25 USD** · 10 fotos digitales · 1 vestuario · escenografía · ampliación 12x18″ de regalo\n**Impresas — $40 USD** · 15 fotos impresas 6x8″ · 3 vestuarios (1 del estudio) · escenografía · ampliación de regalo" };
  SESIONES.anitos = { label: "Cumpleaños infantiles (Para añitos)", intro: "**Ofertas Para añitos**\n\n**Oferta 1 — $60 USD** · 15 fotos digitales · ampliación 12x18″ de regalo\n**Oferta 2 — $100 USD** · Álbum personalizado 6x8″ con 20 fotos · ampliación de regalo\n**Oferta 3 — $150 USD** · Photobook 8x12″ de 20 fotos · ampliación 20x24″ de regalo\n\nMaquillaje y peinado para mamá incluidos. Locación estudio o exteriores." };
  SESIONES.quinceanero = { label: "Quinceañeros · Ofertas Boys", intro: "**Ofertas Boys para quinceañeros**\n\n**PREMIUM — $60 USD**\n✓ 10 fotos digitales de estudio o exteriores\n✓ Asesoramiento de poses\n✓ 2 cambios de ropa del cliente\n✓ Ampliación 12x18 de regalo\n\n**ROYAL — $130 USD**\n✓ Álbum personalizado con 10 fotos impresas 8x10 (pueden ser estudio y exteriores)\n✓ Asesoramiento de poses\n✓ 4 cambios de ropa del cliente\n✓ Ampliación 12x18 con cuadro\n\n**DIAMANTE — $190 USD**\n✓ Photobook 8x10 con 20 fotos\n✓ Asesoramiento de poses\n✓ 4 cambios de ropa\n✓ Estudio y exteriores\n✓ Ampliación 12x18 con cuadro" };

  const OFERTAS_POR_TIPO = {
    boda: [
      { name: "Oferta 1", precio: "$120 USD", detail: "10 fotos digitales · 1 ampliación 12x18″ · maquillaje y peinado profesional incluidos · estudio · 2 cambios de vestuario: 1 del estudio y 1 del cliente" },
      { name: "Oferta 2", precio: "$190 USD", detail: "Álbum personalizado 8x10″ con 15 fotos · 1 ampliación 12x18″ · maquillaje y peinado profesional incluidos · estudio y exteriores · 2 cambios de vestuario: 1 del estudio y 1 del cliente · video del making off de la sesión de regalo" },
      { name: "Oferta 3", precio: "$250 USD", detail: "Photobook 8x10″ con 20 fotos · 1 ampliación 12x18″ · maquillaje y peinado profesional incluidos · estudio y exteriores · 2 cambios de vestuario: 1 del estudio y 1 del cliente · video del making off de la sesión de regalo" }
    ],
    quinceanera: [
      { name: "Oferta 1", precio: "$90 USD", detail: "15 fotos digitales · ampliación 12x18″ de regalo · maquillaje y peinado profesional · 3 vestuarios: 1 traje y 2 cambios en tendencia · locación: estudio o exteriores" },
      { name: "Oferta 2", precio: "$180 USD", detail: "Álbum 8x10″ de 20 fotos · ampliación 12x18″ de regalo · maquillaje y peinado profesional · 4 vestuarios: 2 trajes y 2 cambios en tendencia · locación: estudio o exteriores" },
      { name: "Oferta 3", precio: "$290 USD", detail: "Photobook 8x12″ de 20 fotos · revista 8x12″ con 10 fotos · ampliación 20x24″ de regalo · maquillaje y peinado profesional asistido · 6 vestuarios: 3 trajes y 3 cambios en tendencia · locación: estudio y exteriores" },
      { name: "Golden Exclusive", precio: "$380 USD", detail: "Photobook 12x16″ de 25 fotos con caja de protección · revista 8x12″ con 15 fotos · lienzo enmarcado de 32x42″ · maquillaje y peinado profesional asistido · 8 vestuarios: 3 trajes, 3 cambios en tendencia y 2 artísticos · regalo sorpresa · locación: estudio y exteriores" }
    ],
    maternidad: [
      { name: "Oferta 1", precio: "$25 USD", detail: "5 fotos digitales en estudio · 1 vestuario · maquillaje y peinado profesional" },
      { name: "Oferta 2", precio: "$35 USD", detail: "10 fotos digitales · 2 vestuarios · ampliación 12x18″ · estudio o exteriores" },
      { name: "Oferta 3", precio: "$55 USD", detail: "15 fotos impresas 6x8″ · 3 vestuarios · ampliación 12x18″ de regalo" }
    ],
    newborn: [
      { name: "Oferta 1", precio: "$25 USD", detail: "5 fotos digitales en estudio · solo el bebé · ampliación de regalo" },
      { name: "Oferta 2", precio: "$45 USD", detail: "10 fotos impresas 6x8″ con los padres · 2 vestuarios del bebé · vestuario para mamá" },
      { name: "Oferta 3", precio: "$70 USD", detail: "Photobook 8x12″ de 20 fotos con los padres · 3 vestuarios del bebé · vestuario para mamá" }
    ],
    familia: [
      { name: "Familiares · Digitales", precio: "$30 USD", detail: "5 fotos digitales · 1 vestuario · maquillaje y peinado (mamá y niña grande) · hasta 4 personas · estudio" },
      { name: "Familiares · Impresas", precio: "$50 USD", detail: "10 fotos impresas 6x8″ · 2 vestuarios · escenografía · ampliación de regalo · estudio o exteriores" }
    ],
    "madres-hijas": [
      { name: "Madres e hijas · Digitales", precio: "$45 USD", detail: "10 fotos digitales · 2 vestuarios exclusivos · maquillaje y peinado madre e hija · ampliación de regalo" },
      { name: "Madres e hijas · Impresas", precio: "$65 USD", detail: "15 fotos impresas 6x8″ · 3 vestuarios exclusivos y accesorios · ampliación de regalo" }
    ],
    ninos: [
      { name: "Niños solos · Digitales", precio: "$25 USD", detail: "10 fotos digitales · 1 vestuario · escenografía · ampliación 12x18″ de regalo" },
      { name: "Niños solos · Impresas", precio: "$40 USD", detail: "15 fotos impresas 6x8″ · 3 vestuarios (1 del estudio) · escenografía · ampliación de regalo" }
    ],
    anitos: [
      { name: "Añitos · Oferta 1", precio: "$60 USD", detail: "15 fotos digitales · maquillaje y peinado para mamá · 2 vestuarios para niñ@ · ampliación de regalo" },
      { name: "Añitos · Oferta 2", precio: "$100 USD", detail: "Álbum 6x8″ con 20 fotos · maquillaje y peinado para mamá · ampliación de regalo" },
      { name: "Añitos · Oferta 3", precio: "$150 USD", detail: "Photobook 8x12″ de 20 fotos · maquillaje y peinado para mamá · ampliación 20x24″" }
    ],
    quinceanero: [
      { name: "PREMIUM", precio: "$60 USD", detail: "10 fotos digitales de estudio o exteriores · asesoramiento de poses · 2 cambios de ropa del cliente · ampliación 12x18 de regalo" },
      { name: "ROYAL", precio: "$130 USD", detail: "Álbum personalizado con 10 fotos impresas 8x10 (pueden ser estudio y exteriores) · asesoramiento de poses · 4 cambios de ropa del cliente · ampliación 12x18 con cuadro" },
      { name: "DIAMANTE", precio: "$190 USD", detail: "Photobook 8x10 con 20 fotos · asesoramiento de poses · 4 cambios de ropa · estudio y exteriores · ampliación 12x18 con cuadro" }
    ]
  };

  // Extras por tipo: la lámina general de extras es solo para quinceañeras (indicado por el usuario);
  // infantiles/familiares usan los extras al pie de su lámina; el resto consulta por WhatsApp.
  const EXTRAS_POR_TIPO = {
    quinceanera: [
      { value: "Vestuario extra — $10 USD", label: "Vestuario extra", sub: "$10 USD" },
      { value: "Traje extra — $15 USD", label: "Traje extra", sub: "$15 USD" },
      { value: "Trajes exclusivos para exteriores — $20 USD", label: "Trajes exclusivos para exteriores", sub: "$20 USD" },
      { value: "Revista 8x12 de 10 fotos — $40 USD", label: "Revista 8x12\" de 10 fotos", sub: "$40 USD" },
      { value: "Photobook 8x12 de 20 fotos — $180 USD", label: "Photobook 8x12\" de 20 fotos", sub: "$180 USD" },
      { value: "Fotos con familiares — $5 USD por familiar", label: "Fotos con familiares", sub: "$5 USD por cada familiar" },
      { value: "Estoy bien, gracias", label: "Estoy bien, gracias" }
    ],
    quinceanero: [
      { value: "Vestuario extra — $10 USD", label: "Vestuario extra", sub: "$10 USD" },
      { value: "Traje extra — $15 USD", label: "Traje extra", sub: "$15 USD" },
      { value: "Trajes exclusivos para exteriores — $20 USD", label: "Trajes exclusivos para exteriores", sub: "$20 USD" },
      { value: "Fotos con familiares — $5 USD por familiar", label: "Fotos con familiares", sub: "$5 USD por cada familiar" },
      { value: "Estoy bien, gracias", label: "Estoy bien, gracias" }
    ],
    familia: [
      { value: "Vestuario extra del cliente — $3 USD", label: "Vestuario extra (cambio del cliente)", sub: "$3 USD" },
      { value: "Vestuario extra del estudio — $5 USD", label: "Vestuario extra (cambio del estudio)", sub: "$5 USD" },
      { value: "Incluir personas a la oferta — $5 USD", label: "Incluir personas a la oferta", sub: "$5 USD" },
      { value: "Foto extra (hasta 5 fotos) — $2 USD", label: "Foto (hasta 5 fotos extras)", sub: "$2 USD" },
      { value: "Servicio express — $2 USD por foto", label: "Servicio express", sub: "$2 USD por foto" },
      { value: "Estoy bien, gracias", label: "Estoy bien, gracias" }
    ]
  };
  EXTRAS_POR_TIPO["madres-hijas"] = EXTRAS_POR_TIPO.familia;
  EXTRAS_POR_TIPO.ninos = EXTRAS_POR_TIPO.familia;
  EXTRAS_POR_TIPO.anitos = EXTRAS_POR_TIPO.familia;

  const LEGAL_REAL = "Información importante:\n\n• Agendar la cita cuesta $30 USD, abonables en un primer encuentro con prueba de vestuario y maquillaje. Es una garantía para ambas partes y se descuenta del pago final. De no presentarse, se pierde ese pago inicial. Hay derecho a un cambio de fecha con antelación de 15 días (se tienen en cuenta casos específicos).\n\n• Firmarás un contrato con fecha, hora y oferta seleccionada, y otros puntos de relevancia.\n\n• La puntualidad define una sesión: 1 h de retraso equivale a $10 USD; a las 2 h se cancela la sesión.\n\n• Durante la sesión está prohibido hacer fotos, porque interrumpe el trabajo de los fotógrafos.\n\n• Las fotos con padres y hermanos están incluidas; solo se pagan los servicios extras.\n\n• No se permiten acompañantes: en el estudio solo estarán quienes participarán en la sesión.\n\n• Se entregan únicamente las fotos digitales seleccionadas. La matriz completa sin editar se paga por separado.\n\n• El pago se hace íntegro el día de la sesión, antes de iniciar, en la moneda establecida en el contrato.";

  // ---------- Motor del asistente (una pregunta por pantalla, igual que el flujo de referencia) ----------
  const stage = document.getElementById("stage");
  const bar = document.getElementById("bar");
  const answers = {};
  // Entrada desde una página de servicios/subpágina: ?tipo=boda&origen=Bodas
  const params = new URLSearchParams(location.search);
  if (SESIONES[params.get("tipo")]) answers.tipo = params.get("tipo");
  if (params.get("oferta")) answers.oferta = params.get("oferta");
  if (params.get("origen")) answers.origen = params.get("origen");
  if (params.get("paso") === "salida"){ // solo para la captura de verificación
    answers.tipo = answers.tipo || "familia";
    answers.oferta = "Familiares · Impresas"; answers.legal = "No acepto";
  } else if (params.get("paso") === "resumen"){ // solo para la captura de verificación
    answers.tipo = answers.tipo || "boda";
    answers.oferta = answers.oferta || "Oferta 2";
    answers.donde = "Estudio y exteriores"; answers.legal = "Acepto";
    answers.nombre = "Cliente de prueba"; answers.telefono = "(305) 555-0100";
    answers.correo = "prueba@example.com";
  }
  let steps = buildSteps();
  let idx = answers.tipo ? 1 : 0;
  if (params.get("paso") === "salida"){
    const pos = visibleSteps().findIndex(s => s.id === "salida");
    if (pos > -1) idx = pos;
  } else if (params.get("paso") === "resumen"){
    const pos = visibleSteps().findIndex(s => s.id === "resumen");
    if (pos > -1) idx = pos;
  } else if (answers.oferta){
    const posExtras = visibleSteps().findIndex(s => s.id === "extras");
    const posDonde = visibleSteps().findIndex(s => s.id === "donde");
    // Sin paso de extras (p. ej. bodas), se entra directamente en «donde» con la oferta ya marcada.
    const destino = posExtras > -1 ? posExtras : posDonde;
    if (destino > -1) idx = destino;
  }

  function buildSteps(){
    return [
      { id:"tipo", kind:"choice", title:"¿Qué tipo de sesión fotográfica deseas?",
        hint:"Toca la opción que desees",
        options:Object.entries(SESIONES).map(([value,s]) => ({ value, label:s.label })) },
      { id:"intro", kind:"statement", title:() => SESIONES[answers.tipo].label },
      { id:"oferta", kind:"choice", title:"¿Qué oferta deseas?",
        hint:"Toca la opción que desees. Más adelante puedes aclarar tus dudas.",
        options:(OFERTAS_POR_TIPO[answers.tipo] || []).map(o => ({ value:o.name, label:`${o.name} — ${o.precio}`, sub:o.detail })) },
      { id:"extras", kind:"multi", title:"Opciones adicionales a la oferta escogida",
        hint:"Puedes elegir una o varias opciones; si no deseas ninguna, escoge «Estoy bien, gracias» o continúa sin selección.",
        options:(EXTRAS_POR_TIPO[answers.tipo] || [
          { value:"Quiero consultar un extra por WhatsApp", label:"Quiero consultar un extra", sub:"Lo coordinamos por WhatsApp" },
          { value:"Estoy bien, gracias", label:"Estoy bien, gracias" }
        ]), skip:() => answers.tipo !== "quinceanera" },
      { id:"donde", kind:"choice", title:"¿Dónde deseas tu sesión?",
        hint:"Toca la opción que desees",
        options:[{value:"Exterior",label:"Exterior"},{value:"Estudio",label:"Estudio"}] },
      { id:"fecha", kind:"text",
        title:"¿Para qué fecha te gustaría reservar?",
        hint:"Si aún no tienes fecha exacta, escribe una aproximada (ej. junio 2026). Puedes dejarlo vacío si lo prefieres.",
        placeholder:"Ej. 15 de junio de 2026",
        optional:true },
      { id:"nino", kind:"text", title:"¿Cuál es el nombre del niño o la niña?",
        placeholder:"Escribe aquí tu respuesta…", skip:() => !INFANTIL.includes(answers.tipo) },
      { id:"edad", kind:"text", title:() => `¿Qué edad va a cumplir ${answers.nino || "tu peque"}?`,
        placeholder:"Escribe aquí tu respuesta…", skip:() => !INFANTIL.includes(answers.tipo) },
      { id:"cumple", kind:"text", title:() => `¿Cuándo es el cumpleaños de ${answers.nino || "tu peque"}?`,
        hint:"Fecha: ejemplo 05/15 o 5 de octubre", placeholder:"Escribe aquí tu respuesta…",
        skip:() => !INFANTIL.includes(answers.tipo) },
      { id:"legal", kind:"legal", title:"Aspectos a conocer",
        hint:"Si no aceptas, no podremos reservar la sesión, pero podrás escribirme tus dudas.",
        text:LEGAL_REAL,
        options:[{value:"Acepto",label:"Acepto"},{value:"No acepto",label:"No acepto"}] },
      { id:"salida", kind:"exit", title:"Gracias por decirlo",
        skip:() => answers.legal !== "No acepto" },
      { id:"nombre", kind:"text", title:"¿Cuál es tu nombre?",
        hint:"Nombre de la persona que está agendando", placeholder:"Escribe aquí tu respuesta…" },
      { id:"telefono", kind:"phone", title:"¿Cuál es tu número de teléfono?",
        hint:"Te contactaremos por WhatsApp. Déjanos tu número y fíjate bien en él.",
        placeholder:"+53 5XXX XXXX" },
      { id:"correo", kind:"email", title:"Déjanos tu correo para enviarte los detalles de reserva",
        placeholder:"tu@correo.com" },
      { id:"duda", kind:"textarea", title:"¿Alguna duda que quieras aclarar?",
        hint:"Escríbenos tus dudas (opcional)", placeholder:"Escribe aquí tu duda…", optional:true },
      { id:"resumen", kind:"summary", title:"Esto es lo que seleccionaste" }
    ];
  }

  function val(v){ return typeof v === "function" ? v() : v; }
  function md(text){ return text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); }
  function esc(s){ return String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

  function visibleSteps(){ return steps.filter(s => !s.skip || !s.skip()); }

  function render(){
    const list = visibleSteps();
    const step = list[idx];
    bar.style.width = Math.round(((idx + 1) / list.length) * 100) + "%";

    let body = "";
    if (step.kind === "multi"){
      // Selección múltiple (extras): cada opción se activa/desactiva con un toque.
      // role="checkbox" + aria-checked en vez de radiogroup, para que los lectores
      // de pantalla anuncien el estado de cada opción por separado.
      const sel = Array.isArray(answers[step.id]) ? answers[step.id] : [];
      const letters = "ABCDEFGHIJ";
      body += `<div role="group" aria-label="${esc(val(step.title))}"><ul class="options">` +
        step.options.map((o,i) => `
          <li><button type="button" class="opt" role="checkbox" aria-checked="${sel.includes(o.value)}"
              data-value="${esc(o.value)}">
            <span class="key" aria-hidden="true">${letters[i] || i + 1}</span>
            <span>${esc(o.label)}${o.sub ? `<small>${esc(o.sub)}</small>` : ""}</span>
          </button></li>`).join("") + `</ul></div>`;
    } else if (step.kind === "choice" || step.kind === "legal"){
      if (step.kind === "legal") body += `<div class="statement">${esc(step.text)}</div>`;
      const letters = "ABCDEFGHIJ";
      body += `<div role="radiogroup" aria-label="${esc(val(step.title))}"><ul class="options">` +
        step.options.map((o,i) => `
          <li><button type="button" class="opt" role="radio" aria-checked="${answers[step.id]===o.value}"
              data-value="${esc(o.value)}">
            <span class="key" aria-hidden="true">${letters[i]}</span>
            <span>${esc(o.label)}${o.sub ? `<small>${esc(o.sub)}</small>` : ""}</span>
          </button></li>`).join("") + `</ul></div>`;
    } else if (step.kind === "statement"){
      body += `<div class="statement">${md(esc(SESIONES[answers.tipo].intro))}</div>`;
    } else if (step.kind === "exit"){
      body += `<div class="statement">${esc("Para reservar una sesión necesitamos estar de acuerdo en estos aspectos: depósito, plazos y entrega de fotografías.")}</div>
        <p class="hint">Volver atrás y releer los aspectos con calma &nbsp;|&nbsp; Visitar la página de servicios para conocer otras opciones</p>
        <div class="actions" style="margin-top:10px">
          <button type="button" class="btn-primary" id="salida-revisar">← Volver a revisar</button>
          <a class="btn-back" style="display:inline-flex;align-items:center;text-decoration:none" href="/servicios">Ir a la página de servicios →</a>
        </div>`;
    } else if (step.kind === "summary"){
      body += summaryHTML();
    } else {
      const type = step.kind === "phone" ? "tel" : step.kind === "email" ? "email" : "text";
      body += step.kind === "textarea"
        ? `<textarea class="field" id="field" rows="3" aria-label="${esc(val(step.title))}" placeholder="${esc(step.placeholder||"")}">${esc(answers[step.id]||"")}</textarea>`
        : `<input class="field" id="field" type="${type}" aria-label="${esc(val(step.title))}" autocomplete="${step.kind==="phone"?"tel":step.kind==="email"?"email":"off"}"${step.kind==="phone" ? ' inputmode="tel"' : step.kind==="email" ? ' inputmode="email"' : ""} placeholder="${esc(step.placeholder||"")}" value="${esc(answers[step.id]||"")}">`;
    }

    const isLast = step.kind === "summary" || step.kind === "exit";
    stage.innerHTML = `
      <div class="fade">
        <p class="step-count">Pregunta ${idx + 1} de ${list.length}</p>
        <h1 id="q-title">${esc(val(step.title))}</h1>
        ${step.hint ? `<p class="hint">${esc(step.hint)}</p>` : ""}
        ${body}
        <p class="error" id="err" role="alert"></p>
        <div class="actions">
          ${idx > 0 && step.kind !== "exit" ? `<button type="button" class="btn-back" id="back">← Atrás</button>` : ""}
          ${isLast ? "" : `<button type="button" class="btn-primary" id="next">${step.kind==="textarea" && idx===list.length-2 ? "Ver resumen" : "Continuar"} <span aria-hidden="true">→</span></button>`}
          ${isLast ? "" : `<span class="enter-hint">Pulsa <kbd>Enter</kbd> para continuar</span>`}
        </div>
      </div>`;

    // Interacciones
    stage.querySelectorAll(".opt").forEach(btn => {
      btn.addEventListener("click", () => {
        if (step.kind === "multi"){
          // Extras: alterna la opción sin borrar las demás.
          // «Estoy bien, gracias» es exclusiva: al elegirla se descartan las
          // demás y si ya estaba sola, se desmarca (dejar el paso sin selección).
          if (!Array.isArray(answers[step.id])) answers[step.id] = [];
          const sel = answers[step.id];
          const v = btn.dataset.value;
          const NONE = "Estoy bien, gracias";
          if (v === NONE){
            answers[step.id] = (sel.length === 1 && sel[0] === NONE) ? [] : [NONE];
          } else {
            const pos = sel.indexOf(v);
            if (pos > -1) sel.splice(pos, 1);
            else {
              const none = sel.indexOf(NONE);
              if (none > -1) sel.splice(none, 1);
              sel.push(v);
            }
          }
          stage.querySelectorAll(".opt").forEach(b =>
            b.setAttribute("aria-checked", answers[step.id].includes(b.dataset.value) ? "true" : "false"));
          return;
        }
        answers[step.id] = btn.dataset.value;
        stage.querySelectorAll(".opt").forEach(b => b.setAttribute("aria-checked", b === btn ? "true" : "false"));
      });
    });
    const nextBtn = document.getElementById("next");
    if (nextBtn) nextBtn.addEventListener("click", advance);
    const backBtn = document.getElementById("back");
    if (backBtn) backBtn.addEventListener("click", () => {
      if (stepping) return;
      idx = Math.max(0, idx - 1);
      changeStep();
    });
    const salidaBtn = document.getElementById("salida-revisar");
    if (salidaBtn) salidaBtn.addEventListener("click", () => {
      if (stepping) return;
      idx = Math.max(0, idx - 1);
      // Flujo de teclado: tras el fundido, la primera opción recibe el foco
      // (sin salto propio) y la posición se corrige solo hacia arriba.
      changeStep(function(){
        const primera = document.querySelector(".opt");
        if (primera) primera.focus({ preventScroll: true });
        scrollStageToStart();
      });
    });
    const field = document.getElementById("field");
    // preventScroll: quien corrige la posición es scrollStageToStart (tras el
    // fundido), así no hay un scroll suave del campo que choque con el ancla.
    if (field && window.innerWidth > 700) field.focus({ preventScroll: true });
    if (isLast) wireSummary();
  }

  // --- Transición suave entre pasos ---------------------------------------
  // Secuencia pensada para que el cambio de posición NO se percima brusco:
  //   (1) el paso actual se desvanece (~200 ms, subiendo levemente);
  //   (2) se renderiza el nuevo paso y la posición se corrige en el instante en
  //       que el contenido está transparente, así el salto de scroll queda
  //       invisible; y (3) el nuevo paso entra con su fundido+ascenso (.fade).
  // Con prefers-reduced-motion se omite el desvanecido y el scroll es instantáneo.
  var STEP_OUT_MS = 200;
  var stepping = false; // bloquea avances/dobles clics mientras hay una transición en curso

  // Enfoca la pregunta para que los lectores de pantalla la anuncien (el cambio
  // de paso no es una navegación de página). No arrebata el foco al campo de
  // respuesta si render() ya lo tenía puesto (escritorio).
  function focusQuestion(){
    const h = document.getElementById("q-title");
    if (h && !(document.activeElement && document.activeElement.id === "field")) {
      h.focus({ preventScroll: true });
    }
  }

  // Corrige la posición SOLO hacia arriba y de forma instantánea ("instant"
  // anula el scroll-behavior:smooth del <html>): si el usuario no había bajado,
  // no se mueve nada (evita un empujón hacia abajo); si estaba abajo, el salto
  // ocurre dentro de changeStep() con el contenido invisible. El 96 refleja el
  // scroll-margin-top de la cabecera sticky para que la pregunta no quede tapada.
  function scrollStageToStart(){
    const anchor = stage.getBoundingClientRect().top + window.scrollY - 96;
    if (window.scrollY > anchor) window.scrollTo({ top: Math.max(0, anchor), behavior: "instant" });
  }

  // Orquesta el cambio de paso con el fundido de salida. `afterRender` permite
  // ajustar el foco tras renderizar (p. ej. la primera opción al volver).
  function changeStep(afterRender){
    if (stepping) return;
    stepping = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wrap = stage.querySelector(".fade");
    const commit = function(){
      render();
      if (typeof afterRender === "function") afterRender();
      else { focusQuestion(); scrollStageToStart(); }
      stepping = false;
    };
    if (reduce || !wrap){ commit(); return; }
    // (1) Fundido de salida del paso actual.
    wrap.classList.add("fade-out");
    // (2)+(3) Al terminar se renderiza y se corrige la posición con el contenido
    // aún transparente; el nuevo .fade entra solo. +20 ms de margen para que el
    // keyframe de salida termine antes de sustituir el DOM.
    window.setTimeout(commit, STEP_OUT_MS + 20);
  }

  function showError(msg){
    const err = document.getElementById("err");
    if (err){ err.textContent = msg; err.classList.add("show"); }
  }

  const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  function advance(){
    if (stepping) return; // hay una transición en curso: no avanzar dos veces
    const list = visibleSteps();
    const step = list[idx];

    if (step.kind === "text" || step.kind === "phone" || step.kind === "email" || step.kind === "textarea"){
      const field = document.getElementById("field");
      const v = field ? field.value.trim() : "";
      if (!step.optional && !v) return showError("Por favor, completa esta pregunta.");
      if (step.kind === "phone" && v.replace(/\D/g,"").length < 8) return showError("Revisa el número: debe tener al menos 8 dígitos.");
      if (step.kind === "email" && !EMAIL_RE.test(v)) {
        const esTldCorto = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]$/.test(v);
        return showError(esTldCorto ? "Revisa el correo: el dominio no parece válido." : "Escribe un correo válido, por ejemplo nombre@dominio.com");
      }
      answers[step.id] = v;
    }
    if ((step.kind === "choice" || step.kind === "legal") && !answers[step.id]){
      return showError("Toca una opción para continuar.");
    }
    if (step.id === "tipo") steps = buildSteps();

    idx = Math.min(idx + 1, visibleSteps().length - 1);
    changeStep();
  }

  function ofertaConPrecio(){
    const o = (OFERTAS_POR_TIPO[answers.tipo] || []).find(x => x.name === answers.oferta);
    if (!o) return answers.oferta;
    // Bodas y quinceañeras: detalle completo de beneficios en resumen/PDF/WhatsApp.
    if (answers.tipo === "boda" || answers.tipo === "quinceanera" || answers.tipo === "quinceanero") {
      return `${o.name} (${o.precio}): ${o.detail}`;
    }
    return `${o.name} (${o.precio})`;
  }

  function summaryRows(){
    const rows = [
      ["Vengo desde", answers.origen],
      ["Tipo de sesión", SESIONES[answers.tipo]?.label],
      ["Oferta", ofertaConPrecio()],
      // Extras (selección múltiple) → texto legible; «Estoy bien, gracias»
      // significa "sin extras" y se descarta para que no aparezca en el
      // resumen/WhatsApp/PDF.
      ["Opciones adicionales", Array.isArray(answers.extras) ? answers.extras.filter(x => x !== "Estoy bien, gracias").join(" · ") : answers.extras],
      ["Dónde", answers.donde],
      ["Fecha deseada", answers.fecha],
      ["Nombre del niño/a", answers.nino],
      ["Edad que cumple", answers.edad],
      ["Cumpleaños", answers.cumple],
      ["Nombre", answers.nombre],
      ["Teléfono", answers.telefono],
      ["Correo", answers.correo],
      ["Duda", answers.duda]
    ];
    return rows.filter(([,v]) => v);
  }

  function summaryHTML(){
    return `<div class="summary"><ul>` +
      summaryRows().map(([k,v]) => `<li><strong>${esc(k)}:</strong> ${esc(v)}</li>`).join("") +
      `</ul></div>
      <p class="fine">En este diseño, <strong>no se guarda nada en un servidor</strong>: al pulsar el botón, tu resumen viaja en el mensaje de WhatsApp hacia el teléfono de Viviana (+53 52727450). Así no necesitas cuenta de Typeform ni pagar suscripciones.</p>
      <p id="pdf-status" class="sr-only" role="status" aria-live="polite"></p>
      <div class="actions" style="margin-top:22px">
        <a class="btn-primary" id="wa-send" target="_blank" rel="noopener noreferrer" href="#">Enviar por WhatsApp <span aria-hidden="true">→</span></a>
        <button type="button" class="btn-back" id="pdf-download">Descargar resumen en PDF</button>
      </div>`;
  }

  function waMessage(){
    const lines = ["Hola Viviana, completé el formulario de ofertas:", ""];
    summaryRows().forEach(([k,v]) => lines.push(`${k}: ${v}`));
    lines.push("", "Quedo atenta(o) a los detalles de reserva. ¡Gracias!");
    return lines.join("\n");
  }

          const LOGO_PNG_DATA = "data:image/png;base64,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"; // Logo Áurea incrustado (data-URI) para el PDF.

  async function loadJsPDF() {
    if (window.jspdf) return window.jspdf.jsPDF;
    await new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
      s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
    return window.jspdf.jsPDF;
  }

  async function generatePdf() {
    const clean = (s) => String(s || "").replace(/[″“”]/g, '"').replace(/[✓•→✦]/g, "-").replace(/[—–]/g, "-");
    const JsPDF = await loadJsPDF();
    const doc = new JsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
    const DORADO = [197, 160, 89], DORADO_OSC = [138, 106, 47], GRIS = [111, 106, 97], NEGRO = [10, 10, 10], TINTA = [43, 43, 40];
    // Logo (si falla la carga, el PDF se genera sin logo).
    try {
      const img = await new Promise((res, rej) => {
        const im = new Image();
        im.onload = () => res(im); im.onerror = rej;
        im.src = LOGO_PNG_DATA || "./assets/aurea-logo-negro.png";
      });
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
      canvas.getContext("2d").drawImage(img, 0, 0);
      const logoH = 28 * img.naturalHeight / img.naturalWidth;
      doc.addImage(canvas.toDataURL("image/png"), "PNG", (210 - 28) / 2, 18, 28, logoH);
    } catch (e) {}
    doc.setFont("helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(...GRIS);
    doc.text("AUREA · PHOTO STUDIO", 105, 56, { align: "center" });
    doc.setFont("times", "normal"); doc.setFontSize(26); doc.setTextColor(...NEGRO);
    doc.text("Solicitud de reserva", 105, 68, { align: "center" });
    doc.setFont("helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(...GRIS);
    doc.text(clean("Viviana Sosa Jaén · Fotografía — Matanzas, Cuba"), 105, 76, { align: "center" });
    doc.setDrawColor(...DORADO); doc.setLineWidth(0.5);
    doc.line(48, 84, 162, 84);
    let y = 94;
    summaryRows().forEach((r, i) => {
      const k = clean(r[0]), v = clean(r[1]);
      doc.setFont("helvetica", "normal"); doc.setFontSize(10);
      const lineas = doc.splitTextToSize(v, 105); // ancho útil: 210 − margen der. 18 − x valor 87;
      const filaH = 8 + (lineas.length - 1) * 5;
      if (y + filaH > 258) { doc.addPage(); y = 18; }
      if (i % 2 === 0) { doc.setFillColor(251, 245, 234); doc.rect(18, y - 5.5, 174, filaH, "F"); }
      doc.setFont("helvetica", "bold"); doc.setFontSize(10); doc.setTextColor(...DORADO_OSC);
      doc.text(k, 22, y);
      doc.setFont("helvetica", "normal"); doc.setTextColor(...TINTA);
      doc.text(lineas, 87, y);
      doc.setDrawColor(231, 225, 211); doc.setLineWidth(0.3);
      doc.line(18, y - 5.5 + filaH, 192, y - 5.5 + filaH);
      y += filaH;
    });
    const yLinea = y + 6;
    doc.setDrawColor(...DORADO); doc.setLineWidth(0.5);
    doc.line(48, yLinea, 162, yLinea);
    doc.setFont("helvetica", "normal"); doc.setFontSize(8.5); doc.setTextColor(...GRIS);
    const nota = doc.splitTextToSize(clean("Nota: este PDF es la copia de tu solicitud. La reserva se confirma al agendar la cita ($30 USD, descontable del pago final) y firmar el contrato. El pago total se realiza el día de la sesión, antes de iniciar."), 174);
    doc.text(nota, 18, yLinea + 8);
    doc.setPage(doc.getNumberOfPages());
    doc.setDrawColor(...DORADO); doc.setLineWidth(0.5);
    doc.line(18, 269, 192, 269);
    doc.setFont("helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(...GRIS);
    doc.text(clean("Viviana Sosa Jaén Fotografía · +53 52727450 · vivianasosajaen.pages.dev"), 105, 276, { align: "center" });
    doc.setFont("times", "italic"); doc.setFontSize(10); doc.setTextColor(...DORADO_OSC);
    doc.text(clean("Donde la luz crea recuerdos que duran para siempre"), 105, 284, { align: "center" });
    doc.save("solicitud-viviana-sosa-jaen.pdf");
  }

  async function onPdfClick(btn) {
    if (!btn || btn.disabled) return;
    btn.disabled = true;
    const status = document.getElementById("pdf-status");
    if (status) status.textContent = "Generando PDF...";
    try { await generatePdf(); }
    catch (e) { showError("No pudimos generar el PDF. Intenta de nuevo o envía el resumen por WhatsApp."); }
    finally { btn.disabled = false; if (status) status.textContent = ""; }
  }

  function renderSuccessScreen() {
    bar.style.width = "100%";
    stage.innerHTML = `
      <div class="fade" style="text-align:center;padding:20px 0 6px">
        <p class="step-count">Solicitud registrada</p>
        <h1 id="q-title" tabindex="-1">¡Listo! Tu solicitud está preparada</h1>
        <p class="hint" style="max-width:48ch;margin-left:auto;margin-right:auto">Se abrió WhatsApp con tu resumen. Envía el mensaje para que Viviana reciba tu solicitud. Si la ventana no se abrió, usa el botón de abajo.</p>
        <p id="pdf-status" class="sr-only" role="status" aria-live="polite"></p>
        <div class="actions" style="justify-content:center">
          <a class="btn-primary" id="wa-again" target="_blank" rel="noopener noreferrer" href="https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMessage())}">Abrir WhatsApp de nuevo</a>
          <button type="button" class="btn-back" id="success-pdf">Descargar copia en PDF</button>
        </div>
        <p style="margin-top:18px"><a href="/servicios" class="link-gold">Volver a la página de servicios</a></p>
      </div>`;
    const b = document.getElementById("success-pdf");
    if (b) b.addEventListener("click", () => onPdfClick(b));
    const h = document.getElementById("q-title");
    if (h) h.focus();
  }

  function wireSummary(){
    const a = document.getElementById("wa-send");
    if (a) {
      a.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMessage())}`;
      a.addEventListener("click", () => setTimeout(() => renderSuccessScreen(), 450));
    }
    const pdfBtn = document.getElementById("pdf-download");
    if (pdfBtn) pdfBtn.addEventListener("click", () => onPdfClick(pdfBtn));
  }

  // Enter en el wizard equivale a "Siguiente" (excepto textarea, enlaces y "Atrás").
  // En una opción: el clic nativo selecciona y se avanza en el siguiente tick.
  stage.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || e.shiftKey || e.isComposing) return;
    if (e.target.tagName === "TEXTAREA") return;
    if (e.target.tagName === "A") return;
    if (e.target.id === "back") return;
    // El título recibe el foco de forma programática tras cada paso (accesibilidad);
    // su Enter no debe volver a avanzar o se saltaría la siguiente pregunta.
    if (e.target.id === "q-title") return;
    const next = document.getElementById("next");
    if (!next) return;
    if (e.target.closest(".opt")) {
      setTimeout(() => next.click(), 0);
      return;
    }
    e.preventDefault();
    next.click();
  });

  render();
