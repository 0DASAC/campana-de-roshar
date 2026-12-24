import type { Prisma } from '../../src/generated/prisma/client';

export const fabriales = [
  {
    id: 'alertador',
    nombre: 'Alertador',
    imagen: 'ilustraciones/alertador.svg',
    descripcion: 'Este fabrial de bronce contiene un heliodoro y está colocado sobre tres patas telescópicas.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Fabrial',
    subcategoria: null,
    marcos: null,
    cargasMaximas: 5,
    usosMaximos: null,
    rasgos: {
      create: []
    },
    habilidades: {
      create: [
        {
          orden: 0,
          posicion: 'Superior',
          nombre: null,
          descripcion: 'Mientras está activo, un alertador detecta la presencia de una persona, objeto, tipo de spren o fenómeno Investido en particular, parpadeando si se encuentra dentro de su radio. La condición de activación y el radio del alertador se establecen al fabricarlo, pero se pueden restablecer superando una prueba de Manufactura CD 20. Consume 1 carga por cada día que está activo.'
        }
      ]
    }
  },
  {
    id: 'dolorial-reductor',
    nombre: 'Dolorial (reductor)',
    imagen: 'ilustraciones/dolorial-reductor.svg',
    descripcion: 'Los doloriales reductores disminuyen la sensación de dolor del usuario. Este dispositivo de latón tiene “patas” con resorte, similares a garras, que se cierran sobre la extremidad del usuario para absorber el dolor.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Fabrial',
    subcategoria: null,
    marcos: null,
    cargasMaximas: 3,
    usosMaximos: null,
    rasgos: {
      create: []
    },
    habilidades: {
      create: [
        {
          orden: 0,
          posicion: 'Superior',
          nombre: null,
          descripcion: 'Antes de sufrir daño mientras llevas este dolorial, puedes usar una [reacción] y gastar 1 carga para reducir el daño en 1d4.'
        }
      ]
    }
  },
  {
    id: 'moldeador-de-almas',
    nombre: 'Moldeador de almas',
    imagen: 'ilustraciones/moldeador-de-almas.svg',
    descripcion: 'Este antiguo dispositivo, que se lleva en la mano, contiene tres gemas unidas por cadenas de metal.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Fabrial',
    subcategoria: null,
    marcos: null,
    cargasMaximas: 5,
    usosMaximos: null,
    rasgos: {
      create: []
    },
    habilidades: {
      create: [
        {
          orden: 0,
          posicion: 'Superior',
          nombre: null,
          descripcion: 'Los moldeadores de almas transforman la materia en una de las Diez Esencias. La mayoría de ellos producen una sola Esencia, pero algunos pueden crear dos o tres.\nPuedes activar la potencia de Transformación (MAT, Cap. 6) sobre un objeto que el moldeador de almas esté tocando, con estos cambios:\n• Gasta cargas en lugar de Investidura.\n• Transformas los materiales solo en la Esencia vinculada con el moldeador de almas.\n• Si no tienes grados en Transformación, la magnitud de potencia máxima es Pequeña (0,75 m), y usas la puntuación de Voluntad para la prueba de Transformación.\nLa DJ puede gastar [complicación] de esta prueba para romper una de las gemas del moldeador de almas, que no se puede volver a usar hasta que esa gema sea reemplazada.'
        }
      ]
    }
  },
  {
    id: 'drenador',
    nombre: 'Drenador',
    imagen: 'ilustraciones/drenador.svg',
    descripcion: 'Los drenadores absorben la luz tormentosa, generalmente de gemas infusas, para atenuar su brillo con fines estéticos. Este prototipo experimental es mucho más efectivo.',
    ilustradorOriginal: 'Florian Stitz',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Fabrial',
    subcategoria: null,
    marcos: null,
    cargasMaximas: 4,
    usosMaximos: null,
    rasgos: {
      create: []
    },
    habilidades: {
      create: [
        {
          orden: 0,
          posicion: 'Superior',
          nombre: null,
          descripcion: 'Mientras el drenador no esté completamente cargado, podrás tocar con él un objeto o personaje Investido o infundido con la acción Interactuar. El objetivo pierde 2 puntos de Investidura o cargas, y el drenador obtiene 2 cargas.\nPara seleccionar a un personaje reticente, o un objeto sostenido por uno, debes superar una prueba de Agilidad contra su Defensa física.\nCuando está cargado, este fabrial puede vaciarse con un diapasón, con un Radiante que recupera 1 punto de Investidura por carga, o dejando que la Investidura se desvanezca a lo largo de 5 días.'
        }
      ]
    }
  },
  {
    id: 'vinculacanias',
    nombre: 'Vinculacañas',
    imagen: 'ilustraciones/vinculacanias.svg',
    descripcion: 'Las vinculacañas, utensilios de escritura con un rubí fijado en la parte superior, vienen en pares. Cuando el portador de una de ellas gira su rubí, el de la vinculacaña emparejada parpadea. Después de que el otro portador gire su propio rubí, el movimiento de las dos se enlaza, lo que permite la comunicación a largas distancias. Esto requiere ubicaciones fijas.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Fabrial',
    subcategoria: null,
    marcos: null,
    cargasMaximas: 3,
    usosMaximos: null,
    rasgos: {
      create: []
    },
    habilidades: {
      create: [
        {
          orden: 0,
          posicion: 'Superior',
          nombre: null,
          descripcion: 'Mientras las dos vinculacañas emparejadas están activas, su movimiento se vincula, lo que permite la comunicación escrita instantánea entre ambos portadores.\nCada vinculacaña de la pareja lleva la cuenta de sus cargas por separado. Una gasta 1 carga por cada 5 días que está activa.'
        }
      ]
    }
  },
  {
    id: 'calorial',
    nombre: 'Calorial',
    imagen: 'ilustraciones/calorial.svg',
    descripcion: 'Comúnmente conocidos como calentadores, los caloriales generan calor para diversos fines. Este contiene un rubí brillante en una jaula de peltre.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Fabrial',
    subcategoria: null,
    marcos: null,
    cargasMaximas: 5,
    usosMaximos: null,
    rasgos: {
      create: []
    },
    habilidades: {
      create: [
        {
          orden: 0,
          posicion: 'Superior',
          nombre: null,
          descripcion: 'Puedes usar la acción Interactuar para activar el calorial o ajustar su radio e intensidad. Consume cargas según el calor configurado: 1 carga al día para un calor ambiental suave o 1 carga por hora si se configura a una temperatura lo suficientemente alta para actividades como cocinar y herrería.\nSi un personaje toca el calorial mientras está activo, salvo que sea para ajustarlo o desactivarlo, sufre 1d6 de daño por energía.'
        }
      ]
    }
  },
  {
    id: 'brazalete-emocional',
    nombre: 'Brazalete emocional',
    imagen: 'ilustraciones/brazalete-emocional.svg',
    descripcion: 'Las pequeñas gemas del brazalete emocional, engastadas en una muñequera de bronce, parpadean o cambian de color en presencia de diferentes emociones.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Fabrial',
    subcategoria: null,
    marcos: null,
    cargasMaximas: 3,
    usosMaximos: null,
    rasgos: {
      create: []
    },
    habilidades: {
      create: [
        {
          orden: 0,
          posicion: 'Superior',
          nombre: null,
          descripcion: 'Mientras llevas puesto este brazalete, puedes gastar 1 carga como [acción gratuita] para obtener una ventaja en una prueba de Perspicacia contra un personaje situado a 3 metros o menos.'
        }
      ]
    }
  },
  {
    id: 'dolorial-aumentador',
    nombre: 'Dolorial (aumentador)',
    imagen: 'ilustraciones/dolorial-aumentador.svg',
    descripcion: 'Los doloriales aumentadores incrementan la sensación de dolor del objetivo. El mango curvo de este dispositivo acaba en tres “dientes” de zinc que transmiten la sensación de dolor al ser tocado por el dolorial.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento ligero',
        cantidadDados: 1,
        carasDado: 6,
        tipoDeDanio: 'Vital',
        alcance: 'CuerpoACuerpo',
        pericia: null,
        alcanceMetros: null,
        alcanceMaximoMetros: null
      }
    },
    categoria: 'Fabrial',
    subcategoria: 'Arma',
    marcos: null,
    cargasMaximas: 3,
    usosMaximos: null,
    rasgos: {
      create: []
    },
    habilidades: {
      create: [
        {
          orden: 0,
          posicion: 'Superior',
          nombre: null,
          descripcion: 'Al impactar con esta arma, puedes gastar 1 carga para añadir tu modificador de habilidad al daño una vez adicional.'
        }
      ]
    }
  },
  {
    id: 'reloj-fabrial',
    nombre: 'Reloj fabrial',
    imagen: 'ilustraciones/reloj-fabrial.svg',
    descripcion: 'Los relojes fabriales más grandes pueden anunciar la hora cuando están instalados en un edificio, mientras que las versiones más pequeñas pueden usarse como joyas.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Fabrial',
    subcategoria: null,
    marcos: null,
    cargasMaximas: 3,
    usosMaximos: null,
    rasgos: {
      create: []
    },
    habilidades: {
      create: [
        {
          orden: 0,
          posicion: 'Superior',
          nombre: null,
          descripcion: 'Mientras está activo, un reloj fabrial registra y muestra la hora con precisión. Consume 1 carga por cada 5 días de actividad.'
        }
      ]
    }
  }
] satisfies Prisma.ObjetoCreateInput[];
