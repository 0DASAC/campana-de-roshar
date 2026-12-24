import type { Prisma } from '../../src/generated/prisma/client';

export const armaduras = [
  {
    id: 'cuero',
    nombre: 'Cuero',
    imagen: 'ilustraciones/cuero.svg',
    descripcion: 'Generalmente hecha de cuero de cerdo reforzado, esta armadura ligera ofrece cierta protección al usuario sin afectar a la maniobrabilidad.',
    ilustradorOriginal: 'Sami Rytkönen',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    armadura: {
      create: {
        desvio: 1
      }
    },
    categoria: 'Armadura',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'Presentable',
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
    id: 'armadura-de-placas-y-malla',
    nombre: 'Armadura de placas y malla',
    imagen: 'ilustraciones/armadura-de-placas-y-malla.svg',
    descripcion: 'Fabricada a partes iguales en cuero y metal, esta pesada armadura protege todo el cuerpo, aunque requiere mucha fuerza para usarla sin comprometer la movilidad.',
    ilustradorOriginal: 'Sami Rytkönen',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    armadura: {
      create: {
        desvio: 3
      }
    },
    categoria: 'Armadura',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'Voluminosa',
          condicion: 'Siempre',
          orden: 0,
          valor: 4.0,
          valorExperto: 3
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'coraza',
    nombre: 'Coraza',
    imagen: 'ilustraciones/coraza.svg',
    descripcion: 'Favorita de los oficiales militares de todo Roshar, esta armadura está hecha principalmente de cuero, con una coraza y un casco de metal hechos con moldeado de almas para proteger los órganos vitales.',
    ilustradorOriginal: 'Sami Rytkönen',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    armadura: {
      create: {
        desvio: 2
      }
    },
    categoria: 'Armadura',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'Voluminosa',
          condicion: 'Siempre',
          orden: 0,
          valor: 3.0
        },
        {
          tipo: 'Presentable',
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
    id: 'uniforme',
    nombre: 'Uniforme',
    imagen: 'ilustraciones/uniforme.svg',
    descripcion: 'Desde vestimenta militar no combativa hasta ropa que representa la posición en una jerarquía, los uniformes se usan en las numerosas naciones de Roshar para diversos propósitos.',
    ilustradorOriginal: 'Sami Rytkönen',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    armadura: {
      create: {
        desvio: 0
      }
    },
    categoria: 'Armadura',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'Presentable',
          condicion: 'Siempre',
          orden: 0
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'armadura-completa',
    nombre: 'Armadura completa',
    imagen: 'ilustraciones/armadura-completa.svg',
    descripcion: 'Aunque no puede aspirar a igualar la majestuosidad de la armadura esquirlada, los guardias ceremoniales y aristócratas de alto rango de todo Roshar usan esta armadura. El peso de sus placas superpuestas de metal y malla dificulta que pueda usarse con eficacia, a excepción de los guerreros más fuertes.',
    ilustradorOriginal: 'Sami Rytkönen',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    armadura: {
      create: {
        desvio: 4
      }
    },
    categoria: 'Armadura',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'Voluminosa',
          condicion: 'Siempre',
          orden: 0,
          valor: 5.0
        }
      ]
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'armadura-esquirlada',
    nombre: 'Armadura esquirlada',
    imagen: 'ilustraciones/armadura-esquirlada.svg',
    descripcion: null,
    ilustradorOriginal: 'Sami Rytkönen',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    armadura: {
      create: {
        desvio: 5
      }
    },
    categoria: 'Armadura',
    subcategoria: 'Objeto Investido',
    marcos: null,
    cargasMaximas: 4,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'Peligrosa',
          condicion: 'SoloSinPericia',
          orden: 0
        }
      ]
    },
    habilidades: {
      create: [
        {
          orden: 0,
          posicion: 'Inferior',
          nombre: 'Cargas (4 cargas)',
          descripcion: 'Antes de sufrir daño, puedes gastar una carga para aumentar tu valor de desvío en 10 contra ese daño. Cuando la armadura se queda sin cargas, sufre el rasgo Voluminosa [6] y pierde todos los rasgos siguientes excepto Recarga.'
        },
        {
          orden: 1,
          posicion: 'Inferior',
          nombre: 'Rompible',
          descripcion: 'Un atacante puede gastar [oportunidad] para hacer que la armadura esquirlada pierda una carga.'
        },
        {
          orden: 2,
          posicion: 'Inferior',
          nombre: 'Recarga',
          descripcion: 'Restaurar 1 carga cuesta 5 puntos de Investidura o 5 gemas.'
        },
        {
          orden: 3,
          posicion: 'Inferior',
          nombre: 'Atributos mejorados',
          descripcion: 'Otorga Mejorado [Fuerza +2] y [Velocidad +2].'
        },
        {
          orden: 4,
          posicion: 'Inferior',
          nombre: 'Protección de capacidad investida',
          descripcion: 'Las pruebas de capacidades Investidas contra ti sufren una desventaja, y tu valor de desvío se aplica a todos los tipos de daño.'
        }
      ]
    }
  },
  {
    id: 'malla',
    nombre: 'Malla',
    imagen: 'ilustraciones/malla.svg',
    descripcion: 'Compuesta por numerosos anillos metálicos entrelazados, esta armadura destaca por distribuir la fuerza y desviar los impactos de hoja. Con el entrenamiento adecuado, un guerrero puede aprender a compensar su peso.',
    ilustradorOriginal: 'Sami Rytkönen',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    armadura: {
      create: {
        desvio: 2
      }
    },
    categoria: 'Armadura',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: [
        {
          tipo: 'Voluminosa',
          condicion: 'SoloSinPericia',
          orden: 0,
          valor: 3.0
        }
      ]
    },
    habilidades: {
      create: []
    }
  }
] satisfies Prisma.ObjetoCreateInput[];
