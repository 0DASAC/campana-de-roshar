// Reúne los estados iniciales para su carga en la base.
export const cartasEstado = [
  {
    "id": "estado-resuelto",
    "nombre": "Resuelto",
    "tipo": "ventaja",
    "texto": "Mientras te encuentras Resuelto, cuando fallas una prueba, puedes añadir una Oportunidad al resultado. Después de elegir hacerlo, elimina el estado Resuelto."
  },
  {
    "id": "estado-concentrado",
    "nombre": "Concentrado",
    "tipo": "ventaja",
    "texto": "Mientras te encuentras Concentrado, estás fijado y absorto en tu tarea. Cuando usas una habilidad que cuesta concentración, su coste se reduce en 1 punto."
  },
  {
    "id": "estado-mejorado",
    "nombre": "Mejorado",
    "tipo": "ventaja",
    "texto": "Mientras te encuentras Mejorado, uno de tus atributos aumenta temporalmente cuando obtienes ese estado (como se especifica entre corchetes). El atributo especificado obtiene una bonificación igual al número especificado; sin embargo, esta bonificación no cambia tus defensas, salud máxima, concentración máxima ni Investidura máxima.\n\nPor ejemplo, si tienes una Velocidad de 3 y pasas a estar Mejorado [Velocidad +2], obtienes los siguientes beneficios temporalmente:\n♦ Obtienes una bonificación de +2 a las pruebas de Agilidad, Armamento ligero, Hurto y Sigilo.\n♦ Obtienes una bonificación de +2 a cualquier talento que utilice directamente tu Velocidad.\n♦ Aumentas tu valor de movimiento de 9 a 12 metros.\n\nA diferencia de la mayoría de los estados, Mejorado tiene efectos acumulativos y se puede aplicar a más de uno de tus atributos al mismo tiempo."
  },
  {
    "id": "estado-empoderado",
    "nombre": "Empoderado",
    "tipo": "ventaja",
    "texto": "Cuando un Caballero Radiante jura un Ideal, queda Empoderado, otorgándole un estallido de poder sin límites. Mientras se encuentra Empoderado, obtiene una ventaja en todas las pruebas y su Investidura se recarga hasta su máximo al inicio de cada uno de sus turnos. Elimina este estado al final de la escena actual."
  },
  {
    "id": "estado-tumbado",
    "nombre": "Tumbado",
    "tipo": "desventaja",
    "texto": "Mientras te encuentras Tumbado, estás tendido en el suelo. Cuando eso sucede, estás Ralentizado y los ataques cuerpo a cuerpo contra ti obtienen una ventaja. Puedes usar la acción Prevenirse sin cobertura.\n\nPuedes ponerte en pie y poner fin a este estado como ▷. Al hacerlo, tu valor de movimiento se reduce en 1,5 hasta el comienzo de tu siguiente turno.\n\nSi quedas Tumbado mientras trepas o vuelas, caes y sufres daño como de costumbre (consulta “Caídas” en MAT Cap. 10)."
  },
  {
    "id": "estado-desorientado",
    "nombre": "Desorientado",
    "tipo": "desventaja",
    "texto": "Mientras te encuentras Desorientado, tus sentidos se ven alterados, lo cual dificulta la mayoría de las tareas. No puedes usar reacciones, tus sentidos siempre cuentan como ofuscados y las pruebas de Percepción (y pruebas similares en las que tienes que usar tus sentidos) sufren una desventaja."
  },
  {
    "id": "estado-sorprendido",
    "nombre": "Sorprendido",
    "tipo": "desventaja",
    "texto": "Mientras te encuentras Sorprendido, pierdes todas las reacciones, no obtienes una reacción al comienzo del combate o en tu turno, no puedes realizar un turno rápido y obtienes una ▶ menos. Elimina este estado después de tu próximo turno."
  },
  {
    "id": "estado-ralentizado",
    "nombre": "Ralentizado",
    "tipo": "desventaja",
    "texto": "Mientras te encuentras Ralentizado, tu valor de movimiento se reduce a la mitad. Si quedas Ralentizado durante un movimiento, tu movimiento restante se reduce a la mitad (redondeando hacia arriba)."
  },
  {
    "id": "estado-retenido",
    "nombre": "Retenido",
    "tipo": "desventaja",
    "texto": "Mientras te encuentras Retenido, tu valor de movimiento pasa a ser 0. Sufres una desventaja en todas las pruebas, excepto aquellas destinadas a liberarte de tus ataduras. Si el efecto que aplica este estado no establece una CD para escapar, la DJ decidirá si el estado puede eliminarse antes de que finalice y cómo."
  },
  {
    "id": "estado-afligido",
    "nombre": "Afligido",
    "tipo": "desventaja",
    "texto": "Mientras te encuentras Afligido, sufres daño lentamente al transcurrir el tiempo. En combate, al final de cada uno de tus turnos, sufres la cantidad y el tipo de daño especificado por el efecto que te aplicó el estado; normalmente, esta información se indica entre corchetes. Por ejemplo, si quedas Afligido [1d4 vital], sufres 1d4 de daño al final de cada uno de tus turnos.\n\nFuera del combate, en cambio, sufres ese daño cada 10 segundos y después de cada vez que alguien intente eliminar el estado.\n\nA diferencia de la mayoría de los estados, puedes estar Afligido por múltiples efectos simultáneamente. En ese caso, resuelve cada efecto por separado."
  },
  {
    "id": "estado-inconsciente",
    "nombre": "Inconsciente",
    "tipo": "desventaja",
    "texto": "Mientras te encuentras Inconsciente, tu valor de movimiento pasa a ser 0, no puedes moverte ni comunicarte y no eres consciente de lo que te rodea. Cuando se te impone este estado, quedas Tumbado y dejas caer todo lo que sujetas. No puedes interactuar con tu entorno ni usar ninguna acción o reacción que no sea la acción Absorber luz tormentosa y la acción gratuita Revitalizar (si eres Radiante). En combate, siempre tienes un turno lento, pero no puedes hacer nada (excepto las acciones Radiantes mencionadas anteriormente).\n\nLos enemigos suelen ignorar a los personajes Inconscientes si no tienen una razón de peso para hacer lo contrario.\n\nSi eres un PJ, puedes elegir recuperar la consciencia al final de cualquiera de tus turnos (no requiere acción) o cuando un efecto te cura al menos 1 punto de salud. En tal caso, otros personajes pueden sentir que estás consciente, eliminas el estado Inconsciente y, si tienes 0 puntos de salud, recuperas 1. Pero ten cuidado: con la salud tan baja, podrías sufrir otra lesión con facilidad, esta vez potencialmente más peligrosa o mortal.\n\nSi se trata de un PNJ, recobra automáticamente la consciencia cuando recupera 1 punto de salud."
  },
  {
    "id": "estado-agotado",
    "nombre": "Agotado",
    "tipo": "desventaja",
    "texto": "Mientras te encuentras Agotado, te sientes fatigado y tus pruebas de habilidad pasan a ser más difíciles.\n\nCuando obtienes este estado, se indica un número negativo entre corchetes. Después de calcular el resultado de una prueba, pero antes de resolver sus efectos, aplica una penalización igual a este número.\n\nDespués de cada descanso largo, reduce tu penalización de Agotado en 1. El estado se elimina cuando tu penalización es igual a 0.\n\nA diferencia de la mayoría de los estados, Agotado tiene un efecto acumulativo. Cuando obtienes una segunda instancia de este estado, suma su penalización indicada a tu penalización actual. Por ejemplo, si un efecto te deja Agotado [-2], restas 2 del resultado de todas tus pruebas. Si un efecto diferente te deja Agotado [-1], eso aumenta tu penalización, por lo que ahora restas 3 del resultado de todas tus pruebas. Como es habitual, el resultado final de tu prueba no puede ser menor que 0, independientemente de tu penalización."
  },
  {
    "id": "estado-aturdido",
    "nombre": "Aturdido",
    "tipo": "desventaja",
    "texto": "Mientras te encuentras Aturdido en combate, pierdes cualquier reacción y, en tu turno, obtienes dos ▶ menos y no obtienes ninguna reacción. Mientras te encuentras Aturdido fuera del combate, estás abrumado, lo que hace que te muevas y reacciones más lentamente a tu situación a discreción de la DJ."
  },
  {
    "id": "estado-inmovilizado",
    "nombre": "Inmovilizado",
    "tipo": "desventaja",
    "texto": "Mientras te encuentras Inmovilizado, tu valor de movimiento pasa a ser 0 y no te puedes mover ni ser movido por otros efectos."
  }
] as const;
