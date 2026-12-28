/**
 * Contenido público del sitio.
 * Edite este archivo para cambiar textos, contacto, menú e imágenes.
 * Las rutas de imagen son relativas a la carpeta public/.
 */

export const sitio = {
  nombre: 'Estudio Jurídico Pástor & Asociados',
  tituloPagina: 'Estudio Jurídico Pástor & Asociados | Guayaquil',
  descripcion:
    'Asesoría jurídica con trayectoria desde 1900. Estudio Jurídico Pástor & Asociados, en Guayaquil, Ecuador.',
  idioma: 'es',

  menu: [
    { etiqueta: 'Inicio', ancla: '#inicio' },
    { etiqueta: 'El Estudio', ancla: '#el-estudio' },
    { etiqueta: 'Áreas de práctica', ancla: '#areas-de-practica' },
    { etiqueta: 'Historia', ancla: '#historia' },
    { etiqueta: 'Contacto', ancla: '#contacto' },
  ],

  imagenes: {
    logo: {
      src: 'images/logo-pastor-y-asociados.png',
      alt: 'Pástor & Asociados, Estudio Jurídico',
      ancho: 2185,
      alto: 320,
    },
    portada: {
      src: 'images/portada-equilibrio.jpg',
      alt: 'Escultura de equilibrio en bronce: una esfera y un cubo sobre una base triangular.',
    },
    // Ponga false para ocultar ambos retratos sin cambiar el resto del diseño.
    mostrarRetratos: true,
    retratoFundador: {
      src: 'images/retrato-rafael-pastor-larrea.jpg',
      alt: 'Retrato del Dr. Rafael Pástor Larrea, fundador del estudio.',
      ancho: 126,
      alto: 170,
    },
    retratoSocio: {
      src: 'images/retrato-rafael-pastor-lopez.jpg',
      alt: 'Retrato de Rafael Pástor López.',
      ancho: 331,
      alto: 516,
    },
  },

  portada: {
    antetitulo: 'Estudio Jurídico Pástor & Asociados',
    titulo: 'Asesoría jurídica con trayectoria desde 1900',
    lugar: 'Guayaquil, Ecuador',
    areasEtiqueta: 'Áreas de práctica',
    botones: [
      { etiqueta: 'Conozca el estudio', ancla: '#el-estudio', estilo: 'principal' },
      { etiqueta: 'Contacto', ancla: '#contacto', estilo: 'secundario' },
    ],
  },

  estudio: {
    antetitulo: 'Guayaquil',
    titulo: 'El Estudio',
    presentacion:
      'El Estudio Jurídico Pástor & Asociados brinda a la comunidad una asesoría profesional honesta, personalizada y directa. Procuramos una asistencia permanente y actualizada, para representar sus intereses de la manera más correcta y diligente, ante terceros y, cuando sea necesario, ante los órganos jurisdiccionales.',
    historia: {
      antetitulo: 'Desde 1900',
      titulo: 'Nuestra historia',
      generaciones: [
        {
          marca: '1900',
          nombre: 'Dr. Rafael Pástor Larrea',
          fechas: '14 de octubre de 1870 – 12 de diciembre de 1951',
          texto:
            'Fundador del estudio. Desempeñó durante muchos años los cargos de Juez Civil y Juez del Crimen en las provincias de Los Ríos y del Guayas.',
          retrato: true,
        },
        {
          marca: 'II',
          marcaNota: 'Generación',
          nombre: 'Dr. Alberto Pástor Alarcón',
          fechas: '7 de agosto de 1909 – 7 de noviembre de 1960',
          texto: 'Reconocido abogado procesalista y catedrático universitario.',
        },
        {
          marca: 'III',
          marcaNota: 'Generación',
          nombre: 'Rafael Pástor Polo',
          texto:
            'Experto societario de reconocida prestancia, que contó entre sus clientes a importantes grupos económicos del país.',
        },
        {
          marca: 'IV',
          marcaNota: 'Generación',
          nombre: 'Rafael Pástor López',
          texto: 'Continúa la labor del estudio hasta la actualidad.',
          enlace: { etiqueta: 'Ver perfil', ancla: '#perfil' },
        },
      ],
      pieRetratoFundador: 'Dr. Rafael Pástor Larrea',
    },
    perfil: {
      nombre: 'Rafael Pástor López',
      cargo: 'Abogado. Socio de Estudio Jurídico Pástor & Asociados.',
      formacionTitulo: 'Formación académica',
      // Orden inverso: del título más reciente al más antiguo.
      titulos: [
        {
          texto: 'Magíster en Derecho Procesal (2015)',
          universidad: 'Universidad Católica de Santiago de Guayaquil',
          destacado: true,
        },
        {
          texto: 'Especialista en Derecho Procesal (2010)',
          universidad: 'Universidad Católica de Santiago de Guayaquil',
        },
        {
          texto: 'Especialista en Derecho Tributario (2010)',
          universidad: 'Universidad de Castilla-La Mancha, Toledo, España',
        },
        {
          texto:
            'Especialista en Propiedad Intelectual con mención en Derecho de Autor y Propiedad Industrial (2007)',
          universidad: 'Universidad Católica de Santiago de Guayaquil',
        },
        {
          texto: 'Diploma Superior en Propiedad Intelectual (2007)',
          universidad: 'Universidad Católica de Santiago de Guayaquil',
        },
        {
          texto: 'Abogado de los Tribunales y Juzgados de la República (1981)',
          universidad: 'Universidad Católica de Santiago de Guayaquil',
          destacado: true,
        },
      ],
    },
  },

  areas: {
    antetitulo: 'Práctica',
    titulo: 'Áreas de práctica',
    introduccion: 'Atendemos asuntos en cinco áreas del Derecho.',
    serviciosEtiqueta: 'Servicios',
    listado: [
      {
        id: 'mercantil',
        nombre: 'Mercantil',
        servicios: [
          'Recuperación de cartera',
          'Contratos',
          'Defensa de demandas',
          'Coactiva',
        ],
      },
      {
        id: 'societario',
        nombre: 'Societario',
        servicios: [
          'Constitución de compañías',
          'Aumento de capital de empresas',
          'Disolución y liquidación de compañías',
          'Defensa de derechos sociales: denuncia e intervención',
        ],
      },
      {
        id: 'laboral',
        nombre: 'Laboral',
        servicios: [
          'Negociación previa al litigio',
          'Contratación y liquidación del personal',
          'Demandas por conflictos individuales',
        ],
      },
      {
        id: 'civil',
        nombre: 'Civil',
        servicios: [
          'Demandas y defensas ante tribunales de arbitraje',
          'Demandas y defensas judiciales',
          'Contratación',
          'Derecho de familia',
          'Asesoría en la compra y venta de inmuebles',
          'Sucesiones',
        ],
      },
      {
        id: 'propiedad-intelectual',
        nombre: 'Propiedad Intelectual',
        servicios: ['Marcas, patentes e invenciones', 'Competencia desleal'],
      },
    ],
  },

  contacto: {
    antetitulo: 'Guayaquil',
    titulo: 'Contacto',
    invitacion:
      '¿Tiene una consulta jurídica? Escríbanos y le responderemos a la brevedad.',
    nombre: 'Estudio Jurídico Pástor & Asociados',
    ubicacion: 'Guayaquil, Guayas, Ecuador',
    direccion: 'Dátiles 410 entre 4ta y 5ta, Urdesa Central',
    mapaTexto: 'Ver en Google Maps',
    mapaEnlace: 'https://maps.google.com/?q=-2.168811,-79.905937',
    mapaEmbed: 'https://maps.google.com/maps?q=-2.168811,-79.905937&z=17&output=embed',
    mapaTitulo: 'Mapa de la oficina en Dátiles 410, Urdesa Central, Guayaquil',
    telefonos: ['+593 99-948-0810'],
    correo: 'rafaelpastor@estudiopastor.com',
    enlaceCorreo: 'Escribir un correo',
  },

  pie: {
    lugar: 'Guayaquil, Ecuador',
    volver: 'Volver al inicio',
  },
};
