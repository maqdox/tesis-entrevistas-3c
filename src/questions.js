export const BLOCKS = {
  1: {
    title: "Bloque 1: Uso y adopción de herramientas de IA Generativa",
    objective: "Caracterizar las prácticas de uso de herramientas de IA generativa, identificando herramientas empleadas, flujos de trabajo y nivel de dependencia operativa.",
    variable: "Uso de herramientas de IA generativa (Independiente)"
  },
  2: {
    title: "Bloque 2: Riesgos de ciberseguridad percibidos",
    objective: "Identificar los riesgos de ciberseguridad derivados de la integración de herramientas de IA, con énfasis en exposición de datos, código vulnerable y ausencia de gobernanza.",
    variable: "Riesgos de ciberseguridad (Dependiente)"
  },
  3: {
    title: "Bloque 3: Gobernanza y controles existentes",
    objective: "Examinar las percepciones, prácticas y nivel de preparación del equipo en materia de ciberseguridad aplicada al uso de IA.",
    variable: "Gobernanza organizacional (Interviniente)"
  },
  4: {
    title: "Bloque 4: Cultura de seguridad y preparación del equipo",
    objective: "Examinar las percepciones, prácticas y nivel de preparación del equipo (Cultura organizacional y nivel de preparación).",
    variable: "Gobernanza organizacional (Interviniente)"
  }
};

export const QUESTIONS = [
  // ========================
  // BLOQUE 1
  // ========================
  // Preguntas Base (Todos)
  { id: "P1", text: "¿Cuáles herramientas de inteligencia artificial generativa utiliza actualmente en su trabajo diario? ¿Podría describirme brevemente para qué usa cada una?", block: 1, role: ["todos"] },
  { id: "P2", text: "¿Hace cuánto tiempo comenzó a utilizar estas herramientas en sus actividades laborales dentro de Grupo 3C?", block: 1, role: ["todos"] },
  { id: "P3", text: "¿Podría describirme un día típico de trabajo y en qué momentos o tareas intervienen las herramientas de IA? ¿Con qué frecuencia las utiliza?", block: 1, role: ["todos"] },
  { id: "P4", text: "¿Qué tan integradas están estas herramientas en los flujos de trabajo del equipo? ¿Podría trabajar sin ellas al mismo nivel de productividad?", block: 1, role: ["todos"] },
  { id: "P5", text: "Si mañana se le retiraran todas las herramientas de IA, ¿cómo impactaría su productividad y la del equipo? ¿Qué tareas se verían más afectadas?", block: 1, role: ["todos"] },

  // Específicas Gerente
  { id: "1A", text: "¿Cómo fue el proceso de decisión para adoptar herramientas de IA generativa en el equipo? ¿Se realizó alguna evaluación previa de riesgos o beneficios?", block: 1, role: ["gerente"] },
  { id: "1B", text: "¿Cuál es la inversión actual del equipo en licencias de herramientas de IA? ¿Cómo se justifica esa inversión ante la organización?", block: 1, role: ["gerente"] },
  { id: "1C", text: "¿Tiene visibilidad sobre cómo cada subequipo (Desarrollo, AI Solutions, AI Automation) usa las herramientas de IA de manera diferente?", block: 1, role: ["gerente"] },

  // Específicas Jefe
  { id: "1D", text: "¿Cómo se integra Codex específicamente en el flujo de desarrollo? ¿Se usa desde la fase de diseño, solo en codificación, o también en pruebas?", block: 1, role: ["jefe"] },
  { id: "1E", text: "¿Aproximadamente qué porcentaje del código que produce el equipo involucra asistencia de IA generativa?", block: 1, role: ["jefe"] },
  { id: "1F", text: "¿Ha notado diferencias en la calidad del código generado por IA versus el escrito manualmente por el equipo?", block: 1, role: ["jefe"] },

  // Específicas Líder (Hugo)
  { id: "1G", text: "¿Podría describirme qué tipo de flujos de automatización construye en n8n y cómo interviene la IA generativa en esos flujos?", block: 1, role: ["lider"] },
  { id: "1H", text: "¿La IA generativa le ayuda a diseñar los flujos de n8n, o la IA está integrada como un nodo dentro de los flujos que procesan datos?", block: 1, role: ["lider"] },
  { id: "1I", text: "¿Con qué servicios internos de Grupo 3C se conectan los flujos de n8n? Por ejemplo: bases de datos, APIs internas, ERPs, sistemas de RRHH, etc.", block: 1, role: ["lider"] },
  { id: "1J", text: "¿Qué tan dependiente es el equipo de automatización de las herramientas de IA? ¿Podría mantener los flujos actuales sin IA?", block: 1, role: ["lider"] },


  // ========================
  // BLOQUE 2
  // ========================
  // Preguntas Base (Todos)
  { id: "P6", text: "¿Qué riesgos de ciberseguridad considera usted que existen al utilizar herramientas de IA generativa en su área de trabajo?", block: 2, role: ["todos"] },
  { id: "P7", text: "¿Alguna vez ha enviado o visto que se envíen datos sensibles de la empresa (código fuente, datos de clientes, credenciales, información financiera) a una herramienta de IA externa? ¿Con qué frecuencia ocurre?", block: 2, role: ["todos"] },
  { id: "P8", text: "¿Qué tipo de información considera usted que NO debería compartirse con herramientas de IA externas?", block: 2, role: ["todos"] },
  { id: "P9", text: "¿Ha tenido conocimiento de algún incidente de seguridad, fuga de datos o situación de riesgo relacionada con el uso de herramientas de IA en el equipo o en la organización?", block: 2, role: ["todos"] },
  { id: "P10", text: "¿Existe algún proceso de revisión o validación antes de que algo generado o procesado por IA pase a producción?", block: 2, role: ["todos"] },

  // Específicas Gerente
  { id: "2A", text: "Desde su perspectiva gerencial, ¿cuáles son los riesgos más críticos que enfrenta Grupo 3C por el uso de IA, considerando que operamos en múltiples jurisdicciones con distintas regulaciones de protección de datos?", block: 2, role: ["gerente"] },
  { id: "2B", text: "¿Ha recibido consultas o alertas de otras áreas de la organización (legal, cumplimiento, seguridad corporativa) respecto al uso de herramientas de IA?", block: 2, role: ["gerente"] },
  { id: "2C", text: "¿Siente que la velocidad a la que se adoptó la IA superó la capacidad de la organización para evaluar los riesgos asociados?", block: 2, role: ["gerente"] },

  // Específicas Jefe
  { id: "2D", text: "¿Revisa usted o su equipo el código generado por IA antes de integrarlo a los proyectos? ¿Qué tan exhaustiva es esa revisión?", block: 2, role: ["jefe"] },
  { id: "2E", text: "¿Ha identificado patrones específicos de vulnerabilidades en el código que Codex genera? ¿Hay tipos de errores o riesgos que se repiten?", block: 2, role: ["jefe"] },
  { id: "2F", text: "¿Le preocupa que el código generado por IA pueda contener vulnerabilidades de seguridad que no sean evidentes a simple vista?", block: 2, role: ["jefe"] },
  { id: "2G", text: "¿Conoce el concepto de 'alucinaciones de código' (cuando la IA genera referencias a paquetes o dependencias que no existen)? ¿Ha experimentado esto?", block: 2, role: ["jefe"] },
  { id: "2H", text: "¿El proceso de revisión de código antes de producción contempla específicamente riesgos asociados al código generado por IA, o se trata igual que el código manual?", block: 2, role: ["jefe"] },

  // Específicas Líder (Hugo)
  { id: "2I", text: "¿Qué tipo de datos transitan por los flujos de n8n que usted construye? ¿Incluyen datos personales de clientes, empleados, información financiera o credenciales?", block: 2, role: ["lider"] },
  { id: "2J", text: "¿Cómo se almacenan las credenciales y tokens de acceso que los flujos de n8n usan para conectarse a los servicios internos? ¿Están cifradas? ¿Quién tiene acceso?", block: 2, role: ["lider"] },
  { id: "2K", text: "¿Los flujos de n8n envían datos a modelos de IA externos (APIs de OpenAI, Claude, etc.)? Si es así, ¿qué tipo de datos se envían y hay algún filtro o control sobre lo que sale?", block: 2, role: ["lider"] },
  { id: "2L", text: "¿Ha considerado qué pasaría si un flujo de n8n mal configurado expusiera datos sensibles o si un nodo de IA procesara información que no debería?", block: 2, role: ["lider"] },
  { id: "2M", text: "¿Existe algún registro o log de los datos que pasan por los flujos de automatización? ¿Se puede auditar qué información se envió a qué servicio?", block: 2, role: ["lider"] },
  { id: "2N", text: "¿Los flujos de automatización tienen manejo de errores que prevenga la exposición de datos sensibles en caso de fallo?", block: 2, role: ["lider"] },


  // ========================
  // BLOQUE 3
  // ========================
  // Preguntas Base (Todos)
  { id: "P11", text: "¿Existe actualmente alguna política formal o documentada en Grupo 3C que regule el uso de herramientas de IA generativa? Si no existe, ¿hay lineamientos informales o acuerdos verbales?", block: 3, role: ["todos"] },
  { id: "P12", text: "¿Qué controles técnicos existen actualmente para monitorear o restringir el uso de herramientas de IA en el equipo? Por ejemplo: restricciones de red, filtros de datos, herramientas de monitoreo.", block: 3, role: ["todos"] },
  { id: "P13", text: "¿Quién es responsable de supervisar la seguridad en el uso de herramientas de IA dentro del equipo? ¿Existe un rol o función asignada formalmente?", block: 3, role: ["todos"] },
  { id: "P14", text: "¿Conoce usted si Grupo 3C ha evaluado el cumplimiento regulatorio del uso de herramientas de IA respecto a las leyes de protección de datos de los países donde opera?", block: 3, role: ["todos"] },
  { id: "P15", text: "Si pudiera implementar un control o política mañana para mejorar la seguridad en el uso de IA, ¿cuál sería?", block: 3, role: ["todos"] },

  // Específicas Gerente
  { id: "3A", text: "¿Ha habido discusiones a nivel directivo sobre la necesidad de establecer políticas de gobernanza para el uso de IA? ¿Qué barreras ha encontrado?", block: 3, role: ["gerente"] },
  { id: "3B", text: "¿La organización tiene planes de implementar algún marco de seguridad o gobernanza de IA en el corto o mediano plazo?", block: 3, role: ["gerente"] },

  // Específicas Jefe
  { id: "3C", text: "¿El equipo de desarrollo tiene estándares o guías internas sobre qué tipo de datos pueden o no enviarse a herramientas de IA?", block: 3, role: ["jefe"] },
  { id: "3D", text: "¿Utiliza ambientes separados (desarrollo, staging, producción) cuando trabaja con herramientas de IA, o se trabaja directamente con datos de producción?", block: 3, role: ["jefe"] },

  // Específicas Líder (Hugo)
  { id: "3E", text: "¿Los flujos de n8n pasan por algún proceso de aprobación o revisión de seguridad antes de conectarse a servicios internos de producción?", block: 3, role: ["lider"] },
  { id: "3F", text: "¿Existe control de acceso sobre quién puede crear, modificar o activar flujos de automatización en n8n? ¿O cualquier miembro del equipo tiene acceso completo?", block: 3, role: ["lider"] },
  { id: "3G", text: "¿Los flujos de n8n tienen ambientes separados (prueba vs. producción), o se desarrollan y prueban directamente contra los servicios reales?", block: 3, role: ["lider"] },


  // ========================
  // BLOQUE 4
  // ========================
  // Preguntas Base (Todos)
  { id: "P16", text: "¿Ha recibido algún tipo de capacitación o formación sobre ciberseguridad aplicada al uso de herramientas de IA? ¿Y el resto del equipo?", block: 4, role: ["todos"] },
  { id: "P17", text: "En una escala del 1 al 10, ¿qué tan preparado considera que está el equipo para manejar los riesgos de ciberseguridad asociados al uso de IA? ¿Por qué esa calificación?", block: 4, role: ["todos"] },
  { id: "P18", text: "¿Considera que el equipo es consciente de los riesgos de enviar datos sensibles a herramientas de IA externas, o es algo que no se ha discutido abiertamente?", block: 4, role: ["todos"] },
  { id: "P19", text: "¿Cómo reaccionaría el equipo si se implementaran políticas más estrictas sobre el uso de herramientas de IA? ¿Habría resistencia o aceptación?", block: 4, role: ["todos"] },
  { id: "P20", text: "¿Qué tipo de capacitación o recursos cree que necesitaría el equipo para usar herramientas de IA de manera más segura?", block: 4, role: ["todos"] },
  { id: "P21", text: "¿Hay algo más que quiera agregar sobre el uso de herramientas de IA, los riesgos de seguridad, o las necesidades del equipo en esta materia que no hayamos cubierto?", block: 4, role: ["todos"] },

  // Específicas Gerente
  { id: "4A", text: "¿Cómo equilibra la presión de innovar rápidamente con la necesidad de mantener la seguridad? ¿Siente que la velocidad de adopción ha superado la capacidad de control?", block: 4, role: ["gerente"] },

  // Específicas Jefe
  { id: "4B", text: "¿Los desarrolladores más junior tienden a confiar más en el código de IA sin revisarlo, comparado con los senior? ¿Ha observado diferencias en las prácticas de seguridad según la experiencia?", block: 4, role: ["jefe"] },

  // Específicas Líder (Hugo)
  { id: "4C", text: "¿Considera que los flujos de automatización actuales se diseñaron pensando en seguridad desde el inicio, o la seguridad se ha ido considerando después?", block: 4, role: ["lider"] },
  { id: "4D", text: "Si un flujo falla a las 3 de la madrugada y expone datos sensibles en un log o notificación, ¿hay algún mecanismo que detecte o contenga eso automáticamente?", block: 4, role: ["lider"] }
];

export const ROLES = {
  gerente: {
    id: "gerente",
    name: "Regional Applied AI Manager",
    personName: "Arturo Caceres",
    desc: "Visión estratégica, gobernanza corporativa, presupuestos y toma de decisiones."
  },
  jefe: {
    id: "jefe",
    name: "Jefe de AI Development",
    personName: "Jose Guzman",
    desc: "Implementación técnica, flujos de desarrollo de software, y control de calidad del código."
  },
  lider: {
    id: "lider",
    name: "Jefe AI Automation",
    personName: "Hugo Rodriguez",
    desc: "Conexión de IA con sistemas existentes, manejo de flujos de datos e integraciones de APIs."
  }
};
