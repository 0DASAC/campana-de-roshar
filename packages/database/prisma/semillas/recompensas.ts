import type { Prisma } from '../../src/generated/prisma/client';

export const recompensas = [
  {
    id: 'amatista-luz-del-vacio',
    nombre: 'Amatista (luz del vacío)',
    imagen: 'ilustraciones/amatista-luz-del-vacio.svg',
    descripcion: 'Una luz violeta oscura se arremolina en el interior de esta excelente gema. Los cantores Fusionados y Regios pueden usar esta luz para alimentar sus capacidades Investidas.',
    ilustradorOriginal: 'Sami Rytkönen',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Recompensa',
    subcategoria: 'Rango 1',
    marcos: null,
    cargasMaximas: null,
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
          descripcion: 'Un personaje con la capacidad de usar luz del vacío puede usar la acción Absorber luz para vaciar la amatista de luz del vacío y recuperar su Investidura.\nCuando se ha usado de esta manera, se convierte en una amatista común que se puede usar como gema de fabrial para un fabrial único de rango 1 (consulta “Invención de fabriales únicos”, MAT Cap. 7).'
        }
      ]
    }
  },
  {
    id: 'esmeralda-gema-de-fabrial',
    nombre: 'Esmeralda (gema de fabrial)',
    imagen: 'ilustraciones/esmeralda-gema-de-fabrial.svg',
    descripcion: 'Una esmeralda de claridad, corte y calidad excepcionales, que sería apreciada por cualquier artifabriano.',
    ilustradorOriginal: 'Sami Rytkönen',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Recompensa',
    subcategoria: 'Rango 1',
    marcos: null,
    cargasMaximas: null,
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
          descripcion: 'Esta esmeralda se puede usar como gema de fabrial para un fabrial único de rango 1 (consulta “Invención de fabriales únicos”, MAT Cap. 7).'
        }
      ]
    }
  }
] satisfies Prisma.ObjetoCreateInput[];
