import type { Prisma } from '../../src/generated/prisma/client';

export const equipos = [
  {
    id: 'botella',
    nombre: 'Botella',
    imagen: 'ilustraciones/botella.svg',
    descripcion: 'Esta botella de cristal de calidad, estampada con el símbolo del vino zafiro, contiene un líquido cerúleo de dulce aroma.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Equipo',
    subcategoria: null,
    marcos: null,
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
    id: 'libro',
    nombre: 'Libro',
    imagen: 'ilustraciones/libro.svg',
    descripcion: 'Este libro está repleto de conocimientos sobre un tema específico, como, por ejemplo, una época histórica, ingeniería, biología, arquitectura o la fabricación de un tipo específico de fabrial.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Equipo',
    subcategoria: null,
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
          descripcion: 'Cuando dispones de tiempo para consultar este libro mientras haces una prueba relacionada con tu atributo Intelecto, se considera que tienes pericia en el tema.'
        }
      ]
    }
  },
  {
    id: 'chispero',
    nombre: 'Chispero',
    imagen: 'ilustraciones/chispero.svg',
    descripcion: 'Los herdazianos pueden pasar rápidamente sus uñas cristalinas por un chispero, a menudo usado como joya u otro tipo de adorno, para obtener una chispa.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Equipo',
    subcategoria: null,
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
          descripcion: 'Un personaje herdaziano puede usarlo como pedernal y acero, realizando la acción Interactuar para encender abundante combustible en su cercanía. Iniciar un fuego en circunstancias más desafiantes puede requerir 1 minuto o más.'
        }
      ]
    }
  },
  {
    id: 'arcon',
    nombre: 'Arcón',
    imagen: 'ilustraciones/arcon.svg',
    descripcion: 'Este recipiente de madera, de al menos 170 litros de capacidad, puede proteger objetos frágiles o valiosos de la intemperie. Al adquirirlo, contiene dos mudas de ropa común, un juego de suministros quirúrgicos, cinco dosis de antiséptico débil, una pluma de escribir, un bote de tinta, cinco hojas de pergamino, cinco velas, un pedernal y acero, tres botellas de cristal vacías, un diapasón, una flauta y una balanza.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Equipo',
    subcategoria: null,
    marcos: null,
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
    id: 'comida',
    nombre: 'Comida',
    imagen: 'ilustraciones/comida.svg',
    descripcion: 'Grano de lavis envuelto en carne de cerdo seca y cocido al vapor en hojas de tocopeso para aportar humedad y sabor. Estos pasteles de lavis son un plato caliente, sustancioso y refrescante.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Equipo',
    subcategoria: null,
    marcos: null,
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
    id: 'cuerda',
    nombre: 'Cuerda',
    imagen: 'ilustraciones/cuerda.svg',
    descripcion: 'Hecha de sedamarina o, con menos frecuencia, de fibras de lavis o de rocabrote, la cuerda se puede cortar y atar para cambiar su longitud según sea necesario.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Equipo',
    subcategoria: null,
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
          descripcion: 'Esta cuerda de 15 metros se puede cortar infligiéndole 2 de daño o destrozar superando una prueba de Atletismo CD 20.'
        }
      ]
    }
  },
  {
    id: 'suministros-quirurgicos',
    nombre: 'Suministros quirúrgicos',
    imagen: 'ilustraciones/suministros-quirurgicos.svg',
    descripcion: 'Bolsa o caja que contiene vendas, ungüentos, férulas y otros suministros médicos.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Equipo',
    subcategoria: null,
    marcos: null,
    cargasMaximas: null,
    usosMaximos: 10,
    rasgos: {
      create: []
    },
    habilidades: {
      create: [
        {
          orden: 0,
          posicion: 'Superior',
          nombre: null,
          descripcion: 'Este cofre contiene suministros para 10 usos. Cuando haces una prueba de Medicina para tratar a un personaje herido o usas estos suministros de cualquier otra manera, puedes gastar un uso para obtener una ventaja en la prueba.'
        }
      ]
    }
  },
  {
    id: 'grilletes',
    nombre: 'Grilletes',
    imagen: 'ilustraciones/grilletes.svg',
    descripcion: 'Estos pesados grilletes de metal se pueden usar para inmovilizar a un prisionero o encadenarlo a otra atadura. Si se compran, los grilletes incluyen una llave.',
    ilustradorOriginal: 'Vincent Dutrait',
    derechosOriginales: '© 2025 BWG Y DRAGONSTEEL',
    categoria: 'Equipo',
    subcategoria: null,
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
          descripcion: 'Estos grilletes pueden maniatar a un personaje Grande o menor. El personaje se puede liberar superando una prueba de Agilidad CD 25, romperlos superando una prueba de Atletismo CD 25 o infligiéndoles 15 de daño, o forzar su cerradura superando una prueba de Hurto CD 20.'
        }
      ]
    }
  }
] satisfies Prisma.ObjetoCreateInput[];
