import type { Prisma } from '../../src/generated/prisma/client';

export const armas = [
  {
    id: 'alabarda',
    nombre: 'Alabarda',
    imagen: 'ilustraciones/alabarda.svg',
    descripcion: 'Con un mango de más de dos metros de largo y una hoja ancha, un portador con el entrenamiento adecuado puede usar esta alabarda para controlar una amplia franja del campo de batalla.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento pesado',
        cantidadDados: 1,
        carasDado: 10,
        tipoDeDanio: 'Laceracion',
        alcance: 'CuerpoACuerpo',
        pericia: null,
        alcanceMetros: null,
        alcanceMaximoMetros: null
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'ADosManos',
          condicion: 'Siempre',
          orden: 0
        },
        {
          tipo: 'AlcanceCuerpoACuerpo',
          condicion: 'SoloConPericia',
          orden: 1,
          valor: 1.5
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'espada-larga',
    nombre: 'Espada larga',
    imagen: 'ilustraciones/espada-larga.svg',
    descripcion: 'De casi un metro de largo, estas espadas son las favoritas de los aspirantes a duelista alezi que se entrenan para empuñar algún día una hoja esquirlada. Cuando por fin pueden blandir una espada larga con eficacia a una mano, saben que están listos.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento pesado',
        cantidadDados: 1,
        carasDado: 8,
        tipoDeDanio: 'Laceracion',
        alcance: 'CuerpoACuerpo',
        pericia: null,
        alcanceMetros: null,
        alcanceMaximoMetros: null
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'ADosManos',
          condicion: 'SoloSinPericia',
          orden: 0
        },
        {
          tipo: 'PreparacionRapida',
          condicion: 'Siempre',
          orden: 1
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'jabalina',
    nombre: 'Jabalina',
    imagen: 'ilustraciones/jabalina.svg',
    descripcion: 'De más o menos 1,5 metros de largo y con una hoja estrecha en la punta, esta arma está diseñada para cortar el aire al ser lanzada, a la vez que sigue siendo lo suficientemente resistente como para funcionar en el combate cuerpo a cuerpo.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento ligero',
        cantidadDados: 1,
        carasDado: 6,
        tipoDeDanio: 'Laceracion',
        alcance: 'CuerpoACuerpo',
        pericia: null,
        alcanceMetros: null,
        alcanceMaximoMetros: null
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'Arrojadiza',
          condicion: 'Siempre',
          orden: 0,
          valor: 10.0,
          valorSecundario: 40
        },
        {
          tipo: 'Indirecta',
          condicion: 'SoloConPericia',
          orden: 1
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'hacha',
    nombre: 'Hacha',
    imagen: 'ilustraciones/hacha.svg',
    descripcion: 'Diseñada tanto para golpes directos como para ser arrojada, esta hacha de hoja curva es lo suficientemente ligera como para empuñarla fácilmente junto con otra arma con el entrenamiento adecuado.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento pesado',
        cantidadDados: 1,
        carasDado: 6,
        tipoDeDanio: 'Laceracion',
        alcance: 'CuerpoACuerpo',
        pericia: null,
        alcanceMetros: null,
        alcanceMaximoMetros: null
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'Arrojadiza',
          condicion: 'Siempre',
          orden: 0,
          valor: 6.0,
          valorSecundario: 18
        },
        {
          tipo: 'ManoSecundaria',
          condicion: 'SoloConPericia',
          orden: 1
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'cuchillo-de-raysio',
    nombre: 'Cuchillo de raysio',
    imagen: 'ilustraciones/cuchillo-de-raysio.svg',
    descripcion: 'Este cuchillo perversamente bello hecho de metal blanco dorado tiene una esmeralda perfecta engastada en su pomo.',
    ilustradorOriginal: 'Steven Shan',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento ligero',
        cantidadDados: 1,
        carasDado: 4,
        tipoDeDanio: 'Laceracion',
        alcance: 'CuerpoACuerpo',
        pericia: null,
        alcanceMetros: null,
        alcanceMaximoMetros: null
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'Discreta',
          condicion: 'Siempre',
          orden: 0
        },
        {
          tipo: 'Arrojadiza',
          condicion: 'SoloConPericia',
          orden: 1,
          valor: 6.0,
          valorSecundario: 18
        },
        {
          tipo: 'ManoSecundaria',
          condicion: 'SoloConPericia',
          orden: 2
        }
      ]
    },
    habilidades: {
      create: [
        {
          orden: 0,
          posicion: 'Inferior',
          nombre: 'Drenar Investidura',
          descripcion: 'Al impactar, el objetivo pierde 1 punto de Investidura.'
        },
        {
          orden: 1,
          posicion: 'Inferior',
          nombre: 'Extraer alma',
          descripcion: 'Si una sombra cognitiva con cuerpo físico queda reducida a 0 de salud y sufre una lesión debido a esta arma, muere de inmediato y su alma queda capturada en la esmeralda. Hasta que se libera su alma, no puede volver renacer ni escapar al Reino Cognitivo, y finalmente se desvanecerá (destruyéndola permanentemente).'
        }
      ]
    }
  },
  {
    id: 'daga-de-bandido',
    nombre: 'Daga de bandido',
    imagen: 'ilustraciones/daga-de-bandido.svg',
    descripcion: 'Este cuchillo con un glifo grabado está hecho a partir de una punta de lanza rota con el mango restante envuelto en cuero.',
    ilustradorOriginal: 'Steven Shan',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento ligero',
        cantidadDados: 1,
        carasDado: 4,
        tipoDeDanio: 'Laceracion',
        alcance: 'CuerpoACuerpo',
        pericia: 'cuchillo',
        alcanceMetros: null,
        alcanceMaximoMetros: null
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'Discreta',
          condicion: 'Siempre',
          orden: 0
        },
        {
          tipo: 'Arrojadiza',
          condicion: 'SoloConPericia',
          orden: 1,
          valor: 6.0,
          valorSecundario: 18
        },
        {
          tipo: 'ManoSecundaria',
          condicion: 'SoloConPericia',
          orden: 2
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'mandoble',
    nombre: 'Mandoble',
    imagen: 'ilustraciones/mandoble.svg',
    descripcion: 'Esta espada tiene doble filo, mide por encima de un metro y medio de largo y pesa más del doble que una espada larga. Cuando se usa con destreza, este mandoble hace que cada golpe amenace con provocar heridas devastadoras.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento pesado',
        cantidadDados: 1,
        carasDado: 10,
        tipoDeDanio: 'Laceracion',
        alcance: 'CuerpoACuerpo',
        pericia: null,
        alcanceMetros: null,
        alcanceMaximoMetros: null
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'ADosManos',
          condicion: 'Siempre',
          orden: 0
        },
        {
          tipo: 'Mortifera',
          condicion: 'SoloConPericia',
          orden: 1
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'ballesta',
    nombre: 'Ballesta',
    imagen: 'ilustraciones/ballesta.svg',
    descripcion: 'Hecha de madera y rematada con láminas de metal curvadas y flexibles, esta ballesta genera mayor fuerza que un arco típico. Aunque también es más lenta de cargar y disparar, un experto puede disparar con precisión letal a los puntos débiles de la armadura de sus oponentes.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento pesado',
        cantidadDados: 1,
        carasDado: 8,
        tipoDeDanio: 'Laceracion',
        alcance: 'Distancia',
        pericia: null,
        alcanceMetros: 30.0,
        alcanceMaximoMetros: 120
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'ADosManos',
          condicion: 'Siempre',
          orden: 0
        },
        {
          tipo: 'Cargada',
          condicion: 'Siempre',
          orden: 1,
          valor: 1.0
        },
        {
          tipo: 'Mortifera',
          condicion: 'SoloConPericia',
          orden: 2
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'arco-largo',
    nombre: 'Arco largo',
    imagen: 'ilustraciones/arco-largo.svg',
    descripcion: 'El arco largo, el arma predilecta de los arqueros de la mayoría de las naciones, tiene una precisión excepcional a largas distancias. Generalmente diseñado para ser ligeramente más alto que su portador, con el entrenamiento adecuado, el alcance y la precisión de este arco permiten disparar en diversos grados de parábola para sortear la cobertura del objetivo.',
    ilustradorOriginal: null,
    derechosOriginales: null,
    arma: {
      create: {
        habilidad: 'Armamento pesado',
        cantidadDados: 1,
        carasDado: 6,
        tipoDeDanio: 'Laceracion',
        alcance: 'Distancia',
        pericia: null,
        alcanceMetros: 45.0,
        alcanceMaximoMetros: 180
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'ADosManos',
          condicion: 'Siempre',
          orden: 0
        },
        {
          tipo: 'Indirecta',
          condicion: 'SoloConPericia',
          orden: 1
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'lanza-larga',
    nombre: 'Lanza larga',
    imagen: 'ilustraciones/lanza-larga.svg',
    descripcion: 'Con más de dos metros y medio de largo, esta arma está equilibrada para atacar desde la retaguardia de una línea de lanceros. Su asta reforzada es lo suficientemente robusta como para detener un golpe de espada.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento pesado',
        cantidadDados: 1,
        carasDado: 8,
        tipoDeDanio: 'Laceracion',
        alcance: 'CuerpoACuerpo',
        pericia: null,
        alcanceMetros: 1.5,
        alcanceMaximoMetros: null
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'ADosManos',
          condicion: 'Siempre',
          orden: 0
        },
        {
          tipo: 'Defensiva',
          condicion: 'SoloConPericia',
          orden: 1
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'baston',
    nombre: 'Bastón',
    imagen: 'ilustraciones/baston.svg',
    descripcion: 'Este inocuo trozo de madera de dos metros podría confundirse fácilmente con un bastón para caminar. Sin embargo, en manos expertas, puede usarse para protegerse de grupos enteros de oponentes.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento ligero',
        cantidadDados: 1,
        carasDado: 6,
        tipoDeDanio: 'Golpe',
        alcance: 'CuerpoACuerpo',
        pericia: null,
        alcanceMetros: null,
        alcanceMaximoMetros: null
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'ADosManos',
          condicion: 'Siempre',
          orden: 0
        },
        {
          tipo: 'Discreta',
          condicion: 'Siempre',
          orden: 1
        },
        {
          tipo: 'Defensiva',
          condicion: 'SoloConPericia',
          orden: 2
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'honda',
    nombre: 'Honda',
    imagen: 'ilustraciones/honda.svg',
    descripcion: 'Fácil de doblar y de esconder, esta arma a distancia a una mano, hecha de vides de rocabrote o cuero de cerdo ablandado, puede usarse con destreza para lanzar proyectiles en multitud de arcos parabólicos.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento ligero',
        cantidadDados: 1,
        carasDado: 4,
        tipoDeDanio: 'Golpe',
        alcance: 'Distancia',
        pericia: null,
        alcanceMetros: 30.0,
        alcanceMaximoMetros: 120
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'Discreta',
          condicion: 'Siempre',
          orden: 0
        },
        {
          tipo: 'Indirecta',
          condicion: 'SoloConPericia',
          orden: 1
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'cuchillo',
    nombre: 'Cuchillo',
    imagen: 'ilustraciones/cuchillo.svg',
    descripcion: 'Diseñado más para la sutileza que para la confrontación directa, este cuchillo puede llegar a ser mortal en manos de un experto.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento ligero',
        cantidadDados: 1,
        carasDado: 4,
        tipoDeDanio: 'Laceracion',
        alcance: 'CuerpoACuerpo',
        pericia: null,
        alcanceMetros: null,
        alcanceMaximoMetros: null
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'Discreta',
          condicion: 'Siempre',
          orden: 0
        },
        {
          tipo: 'Arrojadiza',
          condicion: 'SoloConPericia',
          orden: 1,
          valor: 6.0,
          valorSecundario: 18
        },
        {
          tipo: 'ManoSecundaria',
          condicion: 'SoloConPericia',
          orden: 2
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'espada-lateral',
    nombre: 'Espada lateral',
    imagen: 'ilustraciones/espada-lateral.svg',
    descripcion: 'Una de las favoritas de la nobleza alezi y diseñada para ser desenvainada en cualquier momento, esta espada ligera es lo suficientemente corta como para empuñarla fácilmente junto con otra arma con el entrenamiento adecuado.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento ligero',
        cantidadDados: 1,
        carasDado: 6,
        tipoDeDanio: 'Laceracion',
        alcance: 'CuerpoACuerpo',
        pericia: null,
        alcanceMetros: null,
        alcanceMaximoMetros: null
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'PreparacionRapida',
          condicion: 'Siempre',
          orden: 0
        },
        {
          tipo: 'ManoSecundaria',
          condicion: 'SoloConPericia',
          orden: 1
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'arco-corto',
    nombre: 'Arco corto',
    imagen: 'ilustraciones/arco-corto.svg',
    descripcion: 'Con una longitud típica de aproximadamente 1,2 metros, dependiendo de la altura de la persona para la que fue diseñado, un experto puede tensar y disparar rápidamente este arco de baja potencia.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento ligero',
        cantidadDados: 1,
        carasDado: 6,
        tipoDeDanio: 'Laceracion',
        alcance: 'Distancia',
        pericia: null,
        alcanceMetros: 9.0,
        alcanceMaximoMetros: 36
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'ADosManos',
          condicion: 'Siempre',
          orden: 0
        },
        {
          tipo: 'PreparacionRapida',
          condicion: 'SoloConPericia',
          orden: 1
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'martillo',
    nombre: 'Martillo',
    imagen: 'ilustraciones/martillo.svg',
    descripcion: 'Con un cuerpo de metal de 1,2 metros de largo y empuñadura de cuero, y con la mayor parte de sus 4 kilos concentrados en su cabeza roma, este martillo es capaz de asestar golpes demoledores cuando un experto aprovecha su inercia. Es el arma predilecta de la infantería pesada de muchas naciones.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento pesado',
        cantidadDados: 1,
        carasDado: 10,
        tipoDeDanio: 'Golpe',
        alcance: 'CuerpoACuerpo',
        pericia: null,
        alcanceMetros: null,
        alcanceMaximoMetros: null
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'ADosManos',
          condicion: 'Siempre',
          orden: 0
        },
        {
          tipo: 'Inercia',
          condicion: 'SoloConPericia',
          orden: 1
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'maza',
    nombre: 'Maza',
    imagen: 'ilustraciones/maza.svg',
    descripcion: 'Con la mayor parte de su peso concentrado en la bola de metal opuesta a su empuñadura, esta arma destaca en manos del guerrero que sabe aprovechar su impulso.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento ligero',
        cantidadDados: 1,
        carasDado: 6,
        tipoDeDanio: 'Golpe',
        alcance: 'CuerpoACuerpo',
        pericia: null,
        alcanceMetros: null,
        alcanceMaximoMetros: null
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'Inercia',
          condicion: 'SoloConPericia',
          orden: 0
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'lanza-corta',
    nombre: 'Lanza corta',
    imagen: 'ilustraciones/lanza-corta.svg',
    descripcion: 'Con un asta de unos dos metros de largo y una punta ancha, esta lanza es el arma predilecta de la infantería alezi de primera línea. Con el entrenamiento adecuado, suele empuñarse junto con un escudo.',
    ilustradorOriginal: null,
    derechosOriginales: null,
    arma: {
      create: {
        habilidad: 'Armamento ligero',
        cantidadDados: 1,
        carasDado: 8,
        tipoDeDanio: 'Laceracion',
        alcance: 'CuerpoACuerpo',
        pericia: null,
        alcanceMetros: null,
        alcanceMaximoMetros: null
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'ADosManos',
          condicion: 'SoloSinPericia',
          orden: 0
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'hoja-esquirlada-de-lilinum',
    nombre: 'Hoja esquirlada de Lilinum',
    imagen: 'ilustraciones/hoja-esquirlada-de-lilinum.svg',
    descripcion: 'De casi dos metros de largo, esta hoja de perversa cabeza ganchuda está perfectamente equilibrada. Un rubí engastado en su pomo brilla tenuemente con luz tormentosa.',
    ilustradorOriginal: 'Sami Rytkönen',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento pesado',
        cantidadDados: 2,
        carasDado: 8,
        tipoDeDanio: 'Espiritual',
        alcance: 'CuerpoACuerpo',
        pericia: null,
        alcanceMetros: null,
        alcanceMaximoMetros: null
      }
    },
    categoria: 'Arma',
    subcategoria: 'Objeto Investido',
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'Mortifera',
          condicion: 'Siempre',
          orden: 0
        },
        {
          tipo: 'Peligrosa',
          condicion: 'SoloSinPericia',
          orden: 1
        }
      ]
    },
    habilidades: {
      create: [
        {
          orden: 0,
          posicion: 'Inferior',
          nombre: 'Invocación/Descarte',
          descripcion: 'Una vez vinculada, puedes usar la acción Interactuar para sacar tu hoja esquirlada, pero no se materializa hasta el inicio de tu siguiente turno. Puedes descartarla con un pensamiento.'
        },
        {
          orden: 1,
          posicion: 'Inferior',
          nombre: 'Lesión espiritual',
          descripcion: 'Cuando su objetivo hace una tirada de lesión, tira contra la tabla Duración de lesiones de hoja esquirlada (MAT, Cap. 7).'
        }
      ]
    }
  },
  {
    id: 'hoja-esquirlada',
    nombre: 'Hoja esquirlada',
    imagen: 'ilustraciones/hoja-esquirlada.svg',
    descripcion: 'De casi dos metros de largo, esta hoja con glifos inscritos es, de alguna manera, lo suficientemente ligera como para sostenerla a una sola mano. Una gema engastada en su pomo brilla tenuemente con luz tormentosa.',
    ilustradorOriginal: 'Sami Rytkönen',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento pesado',
        cantidadDados: 2,
        carasDado: 8,
        tipoDeDanio: 'Espiritual',
        alcance: 'CuerpoACuerpo',
        pericia: null,
        alcanceMetros: null,
        alcanceMaximoMetros: null
      }
    },
    categoria: 'Arma',
    subcategoria: 'Objeto Investido',
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'Mortifera',
          condicion: 'Siempre',
          orden: 0
        },
        {
          tipo: 'Peligrosa',
          condicion: 'SoloSinPericia',
          orden: 1
        }
      ]
    },
    habilidades: {
      create: [
        {
          orden: 0,
          posicion: 'Inferior',
          nombre: 'Invocación/Descarte',
          descripcion: 'Una vez vinculada, puedes usar la acción Interactuar para sacar tu hoja esquirlada, pero no se materializa hasta el inicio de tu siguiente turno. Puedes descartarla con un pensamiento.'
        },
        {
          orden: 1,
          posicion: 'Inferior',
          nombre: 'Lesión espiritual',
          descripcion: 'Cuando su objetivo hace una tirada de lesión, tira contra la tabla Duración de lesiones de hoja esquirlada (MAT, Cap. 7).'
        }
      ]
    }
  },
  {
    id: 'escudo',
    nombre: 'Escudo',
    imagen: 'ilustraciones/escudo.svg',
    descripcion: 'Aunque la infantería suele usarlo como equipo de protección, un experto también puede usar este escudo a una mano, hecho de madera o metal, para golpear entre otros ataques.',
    ilustradorOriginal: 'Sami Rytkönen',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    arma: {
      create: {
        habilidad: 'Armamento pesado',
        cantidadDados: 1,
        carasDado: 4,
        tipoDeDanio: 'Golpe',
        alcance: 'CuerpoACuerpo',
        pericia: null,
        alcanceMetros: null,
        alcanceMaximoMetros: null
      }
    },
    categoria: 'Arma',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'Defensiva',
          condicion: 'Siempre',
          orden: 0
        },
        {
          tipo: 'ManoSecundaria',
          condicion: 'SoloConPericia',
          orden: 1
        }
      ]
    },
    habilidades: {
      create: []
    }
  }
] satisfies Prisma.ObjetoCreateInput[];
