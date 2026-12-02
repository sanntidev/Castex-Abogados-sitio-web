/**
 * Castex Pauls Abogados — Datos Institucionales y Catálogo de Práctica
 */

window.CASTEX_PAULS_DATA = {
  FIRM_CONFIG: {
    name: 'Castex Pauls Abogados',
    domain: 'castexpauls.com.ar',
    city: 'Ciudad Autónoma de Buenos Aires, Argentina',
    addressShort: 'Cerrito 1290, Piso 9º (C1010AAZ)',
    neighborhood: 'Barrio Norte, CABA',
    fullAddress: 'Cerrito 1290, Piso 9º (C1010AAZ), Barrio Norte, Ciudad Autónoma de Buenos Aires, Argentina',
    phoneDisplay: '+54 11 4816-4118',
    phoneHref: 'tel:+541148164118',
    whatsappNumber: '541148164118',
    email: 'info@castexpauls.com.ar',
    linkedinUrl: 'https://www.linkedin.com/company/castexpauls',
    linkedinHandle: '/company/castexpauls',
    hours: 'Lunes a Viernes de 9:00 a 19:00 hs',
    hoursDetail: 'Atención presencial con cita previa en CABA y consultas virtuales nacionales e internacionales.',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Cerrito%201290%2C%20C1010AAZ%2C%20Buenos%20Aires%2C%20Argentina&t=&z=16&ie=UTF8&iwloc=&output=embed',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Cerrito+1290+Barrio+Norte+Buenos+Aires+Argentina'
  },

  PILLARS: [
    {
      number: '01',
      title: 'Expertise (+60 años)',
      description:
        'Con más de 60 años de experiencia en temas de derecho penal, la calidad de nuestro trabajo se refleja en la confianza sostenida de clientes y otros estudios jurídicos.'
    },
    {
      number: '02',
      title: 'Confidencialidad',
      description:
        'Resolvemos temas de alta sensibilidad en los que la discreción y la privacidad de la información son tan importantes como los resultados.'
    },
    {
      number: '03',
      title: 'Profesionalismo',
      description:
        'Superamos con precisión, estrategia y capacidad técnica los desafíos que plantean los casos que reciben atención mediática o tienen un alto nivel de exposición.'
    }
  ],

  PARTNERS_FOR_FUNNEL: [
    {
      id: 'francisco-castex',
      shortName: 'Dr. Francisco Castex',
      fullName: 'Dr. Francisco Castex',
      initials: 'FC',
      photo: './assets/img/team-francisco-castex.jpg',
      role: 'Socio · Penal Económico, Compliance y RPPJ',
      specialtyHint: 'Compliance / RPPJ / Penal Económico'
    },
    {
      id: 'luciano-pauls',
      shortName: 'Dr. Luciano Pauls',
      fullName: 'Dr. Luciano Pauls',
      initials: 'LP',
      photo: './assets/img/team-luciano-pauls.jpg',
      role: 'Socio · Penal Tributario, Federal y Aduanero',
      specialtyHint: 'Penal Tributario / Federal / Aduanero'
    },
    {
      id: 'rosario-alessandretti',
      shortName: 'Dra. Rosario Alessandretti',
      fullName: 'Dra. Rosario Alessandretti',
      initials: 'RA',
      photo: './assets/img/team-rosario-alessandretti.jpg',
      role: 'Socia · Penal Internacional, Ciberdelitos y Procesal',
      specialtyHint: 'Penal Internacional / Ciberdelitos / Procesal'
    }
  ],

  MAIN_PRACTICE_AREAS: [
    {
      id: 'penal-economico',
      funnelTopicId: 'penal-economico',
      title: 'Derecho Penal Económico y Corporativo',
      shortTag: 'Litigio Corporativo',
      recommendedPartner: 'francisco-castex',
      summary:
        'Fraudes corporativos, administración fraudulenta, delitos bancarios, cambiarios, aduaneros y maniobras financieras complejas en defensa de compañías y directivos.',
      approach:
        'Defensa técnica integral para empresas, directorios y ejecutivos frente a investigaciones complejas en el fuero penal económico y federal.',
      icon: 'briefcase',
      cases: [
        'Defensa ante imputaciones por administración fraudulenta y fraudes corporativos',
        'Delitos cambiarios, aduaneros y régimen penal de entidades financieras',
        'Asistencia a víctimas corporativas como parte querellante en estafas complejas',
        'Gestión de crisis penales internas y resguardo patrimonial de directivos'
      ]
    },
    {
      id: 'compliance-rppj',
      funnelTopicId: 'compliance-rppj',
      title: 'Compliance y Responsabilidad Penal Empresaria (RPPJ)',
      shortTag: 'Ley 27.401 · Integridad',
      recommendedPartner: 'francisco-castex',
      summary:
        'Diseño e instrumentación de programas de integridad, prácticas de ética, prevención de riesgos penales y auditorías internas para personas jurídicas.',
      approach:
        'Estructuración preventiva a medida de programas de compliance, matrices de riesgo e investigaciones internas conforme estándares locales e internacionales.',
      icon: 'shield',
      cases: [
        'Diseño e implementación de Programas de Integridad (Ley 27.401)',
        'Auditorías preventivas, due diligence de terceros y mapeo de riesgos penales',
        'Investigaciones internas confidenciales y canales de denuncia corporativos',
        'Capacitación a directorios, gerencias y oficiales de cumplimiento'
      ]
    },
    {
      id: 'penal-tributario',
      funnelTopicId: 'penal-tributario',
      title: 'Derecho Penal Tributario y Lavado de Activos',
      shortTag: 'Fuero Federal · UIF',
      recommendedPartner: 'luciano-pauls',
      summary:
        'Defensa en causas penales tributarias, evasión, encubrimiento y lavado de activos de origen delictivo ante fueros federales y organismos reguladores.',
      approach:
        'Representación especializada en procesos penales tributarios, sumarios regulatorios y causas vinculadas al Régimen Penal Tributario y antilavado.',
      icon: 'scale',
      cases: [
        'Defensa en procesos por evasión simple, agravada y apropiación indebida de tributos',
        'Causas por lavado de activos de origen delictivo y reportes ante la UIF',
        'Intervención ante Juzgados Federales, Penal Económico y organismos fiscales',
        'Estrategias procesales de regularización, sobreseimiento y extinción de la acción'
      ]
    },
    {
      id: 'penal-internacional',
      funnelTopicId: 'penal-internacional',
      title: 'Derecho Penal Internacional y Extradiciones',
      shortTag: 'Litigios Transfronterizos',
      recommendedPartner: 'rosario-alessandretti',
      summary:
        'Intervención en procesos de extradición de alta complejidad y trascendencia pública, cooperación jurídica internacional y litigios transfronterizos.',
      approach:
        'Defensa estratégica en requerimientos de extradición, alertas internacionales, exhortos y articulación con jurisdicciones extranjeras.',
      icon: 'globe',
      cases: [
        'Procesos de extradición pasiva y activa ante la Justicia Federal y CSJN',
        'Análisis y cuestionamiento de notificaciones rojas de Interpol',
        'Cooperación jurídica penal internacional, exhortos y obtención de prueba en el exterior',
        'Coordinación de defensas paralelas en litigios penales multijurisdiccionales'
      ]
    }
  ],

  COMPLEMENTARY_AREAS: [
    {
      id: 'ciberdelincuencia',
      funnelTopicId: 'ciberdelitos-otro',
      title: 'Delitos Informáticos y Ciberdelincuencia',
      description:
        'Defensa y querella en fraudes informáticos, accesos ilegítimos a sistemas corporativos, sustracción de datos y evidencia digital.',
      recommendedPartner: 'rosario-alessandretti'
    },
    {
      id: 'penal-ambiental',
      funnelTopicId: 'ciberdelitos-otro',
      title: 'Derecho Penal Ambiental',
      description:
        'Asesoramiento preventivo y defensa penal ante imputaciones por infracciones a la normativa ambiental y manejo de residuos.',
      recommendedPartner: 'luciano-pauls'
    },
    {
      id: 'alta-exposicion',
      funnelTopicId: 'ciberdelitos-otro',
      title: 'Defensa en Causas de Alta Exposición Mediática',
      description:
        'Conducción técnica discreta y estratégica en expedientes de fuerte impacto público, cuidando garantías procesales y reputación.',
      recommendedPartner: 'francisco-castex'
    },
    {
      id: 'litigios-federales',
      funnelTopicId: 'ciberdelitos-otro',
      title: 'Litigios Federales',
      description:
        'Patrocinio y representación ante tribunales federales de todo el país, Cámaras de Casación y Corte Suprema de Justicia de la Nación.',
      recommendedPartner: 'luciano-pauls'
    }
  ],

  FUNNEL_TOPICS: [
    {
      id: 'penal-economico',
      label: 'Penal Económico / Corporativo',
      subtitle: 'Fraudes, delitos bancarios, cambiarios y aduaneros',
      recommendedPartner: 'francisco-castex'
    },
    {
      id: 'compliance-rppj',
      label: 'Compliance y RPPJ',
      subtitle: 'Programas de integridad, auditorías y Ley 27.401',
      recommendedPartner: 'francisco-castex'
    },
    {
      id: 'penal-tributario',
      label: 'Penal Tributario / Lavado de Activos',
      subtitle: 'Causas tributarias, fuero federal y organismos reguladores',
      recommendedPartner: 'luciano-pauls'
    },
    {
      id: 'penal-internacional',
      label: 'Extradición / Penal Internacional',
      subtitle: 'Extradiciones, cooperación internacional e Interpol',
      recommendedPartner: 'rosario-alessandretti'
    },
    {
      id: 'ciberdelitos-otro',
      label: 'Ciberdelitos / Otro',
      subtitle: 'Delitos informáticos, penal ambiental, litigios federales u otro',
      recommendedPartner: 'rosario-alessandretti',
      isOther: true
    }
  ],

  MODALITIES: [
    {
      id: 'presencial',
      title: 'Reunión presencial en Cerrito 1290, CABA',
      subtitle: 'Cita previa en Barrio Norte · Lun a Vie 9:00 a 19:00 hs',
      messageLabel: 'Reunión presencial en Cerrito 1290, Piso 9º, CABA'
    },
    {
      id: 'videoconferencia',
      title: 'Videoconferencia reservada',
      subtitle: 'Consultas nacionales e internacionales bajo reserva profesional',
      messageLabel: 'Videoconferencia reservada'
    },
    {
      id: 'urgencia',
      title: 'Urgencia procesal / Intervención inmediata',
      subtitle: 'Allanamientos, detenciones, citaciones o medidas urgentes',
      messageLabel: 'Urgencia procesal / Intervención inmediata'
    }
  ],

  TEAM: {
    socios: [
      {
        id: 'francisco-castex',
        name: 'Dr. Francisco Castex',
        role: 'Socio',
        initials: 'FC',
        photo: './assets/img/team-francisco-castex.jpg',
        photoAlt: 'Retrato profesional del Dr. Francisco Castex, Socio de Castex Pauls Abogados',
        category: 'Socio',
        summary:
          'Doctor en Derecho (UBA). Profesor de grado y posgrado en UBA y UCEMA. Autor de "Responsabilidad penal de las personas jurídicas (RPPJ) y Compliance". Oficial del Business Crime Committee (IBA).',
        tags: ['Doctor en Derecho (UBA)', 'Compliance y RPPJ', 'Business Crime (IBA)'],
        bio:
          'Graduado con honores y Doctor en Derecho (UBA). Profesor de grado y posgrado en Derecho Penal y Procesal Penal (UBA y UCEMA). Ex Secretario del Departamento de Derecho Penal (UBA). Autor de numerosos artículos y libros, entre ellos "Responsabilidad penal de las personas jurídicas (RPPJ) y Compliance". Ex funcionario del Poder Judicial y del Ministerio Público Fiscal; ex abogado consultor del Congreso de la Nación, Secretario Letrado del Consejo de la Magistratura y consultor de la Oficina Anticorrupción. Oficial del Business Crime Committee de la International Bar Association (IBA), miembro de la Comisión de Derecho Penal del Colegio de Abogados de la Ciudad de Buenos Aires, CPACF, Colegio de la Abogacía de La Plata y Colegio de Abogados de Rosario.'
      },
      {
        id: 'luciano-pauls',
        name: 'Dr. Luciano Pauls',
        role: 'Socio',
        initials: 'LP',
        photo: './assets/img/team-luciano-pauls.jpg',
        photoAlt: 'Retrato profesional del Dr. Luciano Pauls, Socio de Castex Pauls Abogados',
        category: 'Socio',
        summary:
          'Graduado en la Universidad de Belgrano y especialista en Derecho Penal (UP). Ex secretario en Juzgados y Defensoría Federal y a cargo de la Secretaría Penal Tributaria de San Isidro.',
        tags: ['Especialista en Derecho Penal (UP)', 'Fuero Federal y Tributario', 'Comisión de Justicia CACBA'],
        bio:
          'Graduado en la Universidad de Belgrano y especialista en Derecho Penal por la Universidad de Palermo. Profesor invitado en cursos de derecho penal de AFIP y organismos públicos. Ex asesor del Defensor General de la Nación, ex secretario de la Defensoría Criminal y Correccional Federal N° 3 de Capital Federal, ex secretario del Juzgado Criminal y Correccional Federal N° 1 de Capital Federal y ex secretario a cargo de la Secretaría Penal Tributaria del Juzgado Criminal y Correccional Federal N° 1 de San Isidro. Miembro de la Comisión de Justicia del Colegio de Abogados de la Ciudad de Buenos Aires, Comité de Educación del Rotary Club de Buenos Aires, CPACF y Colegio de Abogados de San Isidro.'
      },
      {
        id: 'rosario-alessandretti',
        name: 'Dra. Rosario Alessandretti',
        role: 'Socia',
        initials: 'RA',
        photo: './assets/img/team-rosario-alessandretti.jpg',
        photoAlt: 'Retrato profesional de la Dra. Rosario Alessandretti, Socia de Castex Pauls Abogados',
        category: 'Socia',
        summary:
          'Graduada con honores (UBA) y Magíster en Derecho Penal (UdeSA). Becaria en Würzburg e investigación en Göttingen (Alemania). Ganadora del Concurso CPI ante la Corte Penal Internacional.',
        tags: ['Magíster en Derecho Penal (UdeSA)', 'Penal Internacional y CPI', 'UBA · Würzburg · Göttingen'],
        bio:
          'Graduada con honores (UBA) y Magíster en Derecho Penal (Universidad de San Andrés). Becaria del posgrado "Digitalization and Law" en la Universidad de Würzburg (Alemania) y estancia de investigación de tesis en Georg-August-Universität Göttingen (Alemania). Integrante del equipo de la UBA ganador del 1° puesto en la III Edición del Concurso CPI ante la Corte Penal Internacional (La Haya, Países Bajos, 2015). Profesora de Derecho Penal y Procesal Penal (UBA) y profesora invitada de posgrado en "Responsabilidad Penal de la Persona Jurídica y Compliance". Miembro de la Comisión de Derecho Penal del Colegio de Abogados de la Ciudad de Buenos Aires y CPACF.'
      }
    ],
    asociados: [
      {
        id: 'marcos-rinaldi',
        name: 'Dr. Marcos Salvador Rinaldi',
        role: 'Asociado',
        initials: 'MR',
        photo: './assets/img/team-marcos-rinaldi.jpg',
        photoAlt: 'Retrato profesional del Dr. Marcos Salvador Rinaldi, Asociado de Castex Pauls Abogados',
        category: 'Asociado',
        summary:
          'Graduado con honores (UBA), maestrando en Derecho Penal (UdeSA). Docente en UBA y profesor en UCEMA.',
        tags: ['UBA (Honores)', 'Maestrando UdeSA', 'Docente UBA · UCEMA'],
        bio:
          'Graduado con honores (UBA), maestrando en Derecho Penal (UdeSA). Docente de Teoría del Delito (UBA) y profesor de Derecho Penal y Procesal Penal (UCEMA). Ex funcionario judicial y ex asesor del Secretario de Comercio Interior de la Nación. Miembro del CPACF y Colegio de Abogados de San Isidro.'
      },
      {
        id: 'javier-urrutia-fino',
        name: 'Dr. Javier Urrutia Fino',
        role: 'Asociado',
        initials: 'JU',
        photo: './assets/img/team-javier-urrutia-fino.jpg',
        photoAlt: 'Retrato profesional del Dr. Javier Urrutia Fino, Asociado de Castex Pauls Abogados',
        category: 'Asociado',
        summary:
          'Graduado (UBA), maestrando en Derecho Penal (UBA). Autor en publicaciones especializadas y docente en UBA y UCEMA.',
        tags: ['UBA', 'Maestrando UBA', 'Autor y Docente'],
        bio:
          'Graduado (UBA), maestrando en Derecho Penal (UBA). Autor en revistas jurídicas especializadas y libros de derecho penal y procesal penal. Profesor de Teoría del Delito (UBA) y de Derecho Penal y Procesal Penal (UBA y UCEMA). Miembro del CPACF.'
      },
      {
        id: 'santiago-venditti',
        name: 'Dr. Santiago Venditti',
        role: 'Asociado',
        initials: 'SV',
        photo: './assets/img/team-santiago-venditti.jpg',
        photoAlt: 'Retrato profesional del Dr. Santiago Venditti, Asociado de Castex Pauls Abogados',
        category: 'Asociado',
        summary:
          'Graduado con honores (UBA), maestrando en Derecho Penal (UBA). Diplomado en Ciberdelincuencia (Austral) y Penal Económico (UBA).',
        tags: ['UBA (Honores)', 'Ciberdelincuencia (Austral)', 'Penal Económico (UBA)'],
        bio:
          'Graduado con honores (UBA), maestrando en Derecho Penal (UBA). Diplomado en Ciberdelincuencia y Tecnologías Aplicadas a la Investigación (Universidad Austral) y en Derecho Penal Económico (UBA). Docente de Derecho Penal y Procesal Penal (UBA). Miembro del CPACF.'
      },
      {
        id: 'victoria-osacar',
        name: 'Dra. Victoria Inés Osácar',
        role: 'Asociada',
        initials: 'VO',
        photo: './assets/img/team-victoria-osacar.jpg',
        photoAlt: 'Retrato profesional de la Dra. Victoria Inés Osácar, Asociada de Castex Pauls Abogados',
        category: 'Asociada',
        summary:
          'Graduada en la UNLP. Docente de Teoría del Delito (UBA) y profesora de Derecho Penal y Procesal Penal (UCEMA).',
        tags: ['UNLP', 'Docente UBA', 'Profesora UCEMA'],
        bio:
          'Graduada en la Universidad Nacional de La Plata (UNLP). Docente de Teoría del Delito (UBA) y profesora de Derecho Penal y Procesal Penal (UCEMA). Miembro del CPACF.'
      },
      {
        id: 'melina-longo',
        name: 'Dra. Melina Daniela Longo',
        role: 'Asociada',
        initials: 'ML',
        photo: './assets/img/team-melina-longo.jpg',
        photoAlt: 'Retrato profesional de la Dra. Melina Daniela Longo, Asociada de Castex Pauls Abogados',
        category: 'Asociada',
        summary:
          'Graduada con honores (UBA). Docente de Régimen del Proceso Penal (UBA). Miembro del CPACF.',
        tags: ['UBA (Honores)', 'Proceso Penal (UBA)', 'CPACF'],
        bio:
          'Graduada con honores (UBA). Docente de Régimen del Proceso Penal (UBA). Miembro del CPACF.'
      }
    ],
    paralegal: [
      {
        id: 'bernardo-sanabria',
        name: 'Bernardo Sanabria',
        role: 'Paralegal',
        initials: 'BS',
        photo: './assets/img/team-bernardo-sanabria.jpg',
        photoAlt: 'Retrato profesional de Bernardo Sanabria, Paralegal de Castex Pauls Abogados',
        category: 'Paralegal',
        summary:
          'Ingresó al Estudio en 1990. Más de tres décadas de experiencia en gestión administrativa y soporte extrajudicial.',
        tags: ['Desde 1990 en el Estudio', 'Gestión Administrativa', 'Soporte Extrajudicial'],
        bio:
          'Ingresó al Estudio en 1990. Asistente paralegal con más de tres décadas de experiencia en gestión de trámites administrativos y soporte de actividades extrajudiciales.'
      }
    ]
  }
};
