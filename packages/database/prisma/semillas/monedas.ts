import type { Prisma } from '../../src/generated/prisma/client';

export const monedas = [
  {
    id: 'esferas-80-marcos',
    nombre: 'Esferas (80 marcos)',
    imagen: 'ilustraciones/esferas-80-marcos.svg',
    descripcion: 'Un conjunto de esferas con gemas de distintos colores.',
    ilustradorOriginal: null,
    derechosOriginales: null,
    categoria: 'Moneda',
    subcategoria: null,
    marcos: 80,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: []
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'esferas-30-marcos',
    nombre: 'Esferas (30 marcos)',
    imagen: 'ilustraciones/esferas-30-marcos.svg',
    descripcion: 'Un puñado de esferas con gemas de tonos rojos y dorados.',
    ilustradorOriginal: null,
    derechosOriginales: null,
    categoria: 'Moneda',
    subcategoria: null,
    marcos: 30,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: []
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'esferas-1000-marcos',
    nombre: 'Esferas (1,000 marcos)',
    imagen: 'ilustraciones/esferas-1000-marcos.svg',
    descripcion: 'Un tesoro de esferas de esmeralda.',
    ilustradorOriginal: 'Sonderflex Studio',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Moneda',
    subcategoria: null,
    marcos: 1000,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: []
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'esferas-10-marcos',
    nombre: 'Esferas (10 marcos)',
    imagen: 'ilustraciones/esferas-10-marcos.svg',
    descripcion: 'Un puñado de esferas de diamante.',
    ilustradorOriginal: 'Sonderflex Studio',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Moneda',
    subcategoria: null,
    marcos: 10,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: []
    },
    habilidades: {
      create: []
    }
  },
  {
    id: 'esferas-500-marcos',
    nombre: 'Esferas (500 marcos)',
    imagen: 'ilustraciones/esferas-500-marcos.svg',
    descripcion: 'Una pequeña fortuna de esferas de zafiro y amatista.',
    ilustradorOriginal: 'Sonderflex Studio',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Moneda',
    subcategoria: null,
    marcos: 500,
    cargasMaximas: null,
    usosMaximos: null,
    rasgos: {
      create: []
    },
    habilidades: {
      create: []
    }
  }
] satisfies Prisma.ObjetoCreateInput[];
