// Reúne los textos originales de las cartas para su carga inicial.
export const cartasEvento = [
  {
    "id": "complicacion-la-emocion",
    "tipo": "complicacion",
    "titulo": "La emoción",
    "textoCombate": "Si esta acción es de ataque, tanto si impacta como si falla, también hace un rasguño a un aliado en tu cercanía o dentro del alcance de tu arma.",
    "textoConversacion": "A menos que gastes 2 puntos de concentración para resistirte, tus ojos brillan de color rojo y dices algo con agresividad.",
    "textoEmpresa": "Tus pensamientos viran hacia la rabia y la violencia. Hasta el final de esta escena, obtienes 1 punto de concentración cada vez que actúas con agresividad."
  },
  {
    "id": "complicacion-huid",
    "tipo": "complicacion",
    "titulo": "¡Huid!",
    "textoCombate": "Un PNJ amigo se asusta y huye corriendo, dejándote expuesto.",
    "textoConversacion": "Mientras estás ocupado hablando, un enemigo aprovecha la distracción y escapa.",
    "textoEmpresa": "Oyes pasos en la piedra que hay detrás de ti y te disparan. ¡Un PNJ desconocido te persigue!"
  },
  {
    "id": "complicacion-temerario",
    "tipo": "complicacion",
    "titulo": "Temerario",
    "textoCombate": "Te exiges demasiado. Sufres 1d6 de daño vital, o sufres 2d6 de daño vital y añades +2 a tu prueba actual.",
    "textoConversacion": "Te has vuelto impredecible e impulsivo. Hasta el final de esta escena, fallas automáticamente en las pruebas de Liderazgo y Persuasión.",
    "textoEmpresa": "Hasta el final de tu próximo turno, sube la apuesta en cada una de tus pruebas. Tu próxima tirada del dado de trama sufrirá una desventaja."
  },
  {
    "id": "complicacion-invasion",
    "tipo": "complicacion",
    "titulo": "Invasión",
    "textoCombate": "Tus oponentes avanzan. Todos los enemigos en esta zona pueden Moverse o Destrabarse inmediatamente como ▷.",
    "textoConversacion": "Uno de los personajes de esta conversación es un agente secreto de tus enemigos.",
    "textoEmpresa": "Tu próxima contribución en esta escena tiene que ser una prueba enfrentada."
  },
  {
    "id": "complicacion-pasado-atormentado",
    "tipo": "complicacion",
    "titulo": "Pasado atormentado",
    "textoCombate": "Te viene a la mente un recuerdo doloroso. Debes usar la acción Recuperarse antes del final de tu siguiente turno o pierdes 1d4 puntos de concentración.",
    "textoConversacion": "Te abruma el remordimiento por tus acciones pasadas, por lo que debes gastar 2 puntos de concentración o saltarte tu próxima contribución.",
    "textoEmpresa": "Una vez fracasaste en un empeño muy parecido a este. Debes gastar 2 puntos de concentración para obtener una ventaja en tu próxima prueba o pierdes 1 punto de concentración sin efectos adicionales."
  },
  {
    "id": "complicacion-ultima-resistencia",
    "tipo": "complicacion",
    "titulo": "Última resistencia",
    "textoCombate": "En tu siguiente prueba de habilidad, sufres una desventaja excepto si tu salud actual está a menos de un tercio de tu salud máxima.",
    "textoConversacion": "Puedes sufrir una desventaja en tu próxima prueba. Si no lo haces y la prueba falla, la conversación pasará a ser un combate.",
    "textoEmpresa": "Si esta contribución tiene éxito, obtienes un éxito adicional. Si falla, sufres un fallo adicional."
  },
  {
    "id": "complicacion-juramento-roto",
    "tipo": "complicacion",
    "titulo": "Juramento roto",
    "textoCombate": "Hasta el final de tu próximo turno, cuando uses una capacidad que cuesta concentración, su coste se incrementa en 1.",
    "textoConversacion": "Un oponente te acusa de ser un rompejuramentos, por lo que recupera 1d4 puntos de concentración.",
    "textoEmpresa": "Sufres las consecuencias de una promesa rota."
  },
  {
    "id": "complicacion-ataque-sorpresa",
    "tipo": "complicacion",
    "titulo": "Ataque sorpresa",
    "textoCombate": "Sufres el estado Sorprendido hasta el final de tu próximo turno.",
    "textoConversacion": "Tu conversación se ve interrumpida por violencia inesperada.",
    "textoEmpresa": "Este empeño se vuelve inesperadamente violento. Un arma a distancia te hace un rasguño y sufres 1d6 de daño por laceración."
  },
  {
    "id": "complicacion-estragos-de-la-guerra",
    "tipo": "complicacion",
    "titulo": "Estragos de la guerra",
    "textoCombate": "En el fragor de la batalla, uno de tus PNJs compañeros sufre una lesión, u otro PJ sufre 1d6 de daño de una fuente inesperada.",
    "textoConversacion": "Tu oponente ha perdido a un ser querido en la guerra. Se resiste automáticamente a los argumentos que adopten un punto de vista beligerante o agresivo.",
    "textoEmpresa": "Este empeño tendrá una consecuencia trágica no deseada, independientemente de si acaba en éxito o fracaso."
  },
  {
    "id": "complicacion-en-la-refriega",
    "tipo": "complicacion",
    "titulo": "En la refriega",
    "textoCombate": "Empieza un suceso negativo llamado “Llegada de refuerzos enemigos”. El suceso se activa si sufre dos Complicaciones más.",
    "textoConversacion": "Tus oponentes están demasiado sedientos de sangre para atender a razones. Pueden resistirse a la influencia de las pruebas de Persuasión sin gastar concentración.",
    "textoEmpresa": "Hasta el final de este empeño, sufres una desventaja en las pruebas para calmar a personas o encontrar soluciones pacíficas."
  },
  {
    "id": "complicacion-corrupcion",
    "tipo": "complicacion",
    "titulo": "Corrupción",
    "textoCombate": "Un enemigo predice tu próximo movimiento y no necesita gastar concentración para su siguiente acción de Esquivar o Acometida reactiva contra ti.",
    "textoConversacion": "La Deshecha Sja-anat se aparece en una superficie reflectante junto a ti y susurra un secreto a tus oponentes.",
    "textoEmpresa": "Tienes una visión clara del futuro, pero este empeño sufre un fracaso."
  },
  {
    "id": "complicacion-traicion",
    "tipo": "complicacion",
    "titulo": "Traición",
    "textoCombate": "Durante este combate, alguien a quien considerabas tu aliado te traiciona.",
    "textoConversacion": "Un PNJ en el que confiabas interviene en tu contra, sembrando dudas en tus argumentos o apoyando a tus oponentes.",
    "textoEmpresa": "Si tu próxima contribución es un fallo, alguien a quien aprecias te considerará un traidor."
  },
  {
    "id": "complicacion-calculado",
    "tipo": "complicacion",
    "titulo": "Calculado",
    "textoCombate": "Los planes de tus adversarios se ponen en marcha. Un enemigo que pueda sentirte obtiene una ▶ adicional en su siguiente turno.",
    "textoConversacion": "Independientemente de si tienes éxito o no en la conversación, tus esfuerzos ayudan a los planes de tus enemigos sin darte cuenta.",
    "textoEmpresa": "Alguien en quien confías es (o fue) un agente del Diagrama."
  },
  {
    "id": "complicacion-rumor-malicioso",
    "tipo": "complicacion",
    "titulo": "Rumor malicioso",
    "textoCombate": "Cometes un error bochornoso durante este combate que más tarde se convertirá en objetivo de burlas.",
    "textoConversacion": "Tu próxima contribución será descartada como un rumor a menos que puedas respaldar tus afirmaciones con pruebas físicas.",
    "textoEmpresa": "A menos que tengas pericia en Alta Sociedad o Escándalos, comienza a correr el rumor de que estás involucrado en una sorprendente aventura amorosa."
  },
  {
    "id": "complicacion-atrocidad",
    "tipo": "complicacion",
    "titulo": "Atrocidad",
    "textoCombate": "La próxima vez que un aliado o tú hagáis una tirada de lesión antes del final de esta escena, resta 1d4 del resultado.",
    "textoConversacion": "La conversación se ve interrumpida por un brutal ataque contra uno de los participantes.",
    "textoEmpresa": "Te llegan noticias de que alguien ha cometido un delito impensable."
  },
  {
    "id": "complicacion-pista-improbable",
    "tipo": "complicacion",
    "titulo": "Pista improbable",
    "textoCombate": "Te distraes por algo que te parece una pista... pero resulta ser una tortita que alguien ha desechado. Pierdes 1 punto de concentración.",
    "textoConversacion": "Un PNJ presenta nuevas pruebas, haciendo que la conversación cambie de rumbo y que tu objetivo pase a ser otro distinto.",
    "textoEmpresa": "Hace poco has dejado un rastro o una pista que podría ayudar a tus enemigos."
  },
  {
    "id": "complicacion-sangre-espectral",
    "tipo": "complicacion",
    "titulo": "Sangre Espectral",
    "textoCombate": "Estás a punto de descubrir que uno de tus oponentes tiene acceso a las Artes Investidas de otro mundo.",
    "textoConversacion": "Alguien está usando un poder extraño para influir sobre ti. Hasta el final de esta escena, obtienes 1 punto de concentración cada vez que actúas de manera agresiva.",
    "textoEmpresa": "Tus actividades durante este empeño han atraído la atención de los Sangre Espectral."
  },
  {
    "id": "complicacion-abrumado",
    "tipo": "complicacion",
    "titulo": "Abrumado",
    "textoCombate": "Te ves sobrepasado. No puedes atacar en el próximo turno.",
    "textoConversacion": "A menos que gastes 2 puntos de concentración para resistirte, tu próxima contribución no puede tomar otro personaje como objetivo.",
    "textoEmpresa": "De repente te ves amenazado por un peligro mayor."
  },
  {
    "id": "complicacion-tormenta-aproximandose",
    "tipo": "complicacion",
    "titulo": "Tormenta aproximándose",
    "textoCombate": "Se aproxima una tormenta. Todos los personajes de la escena tienen que gastar 1 punto de concentración o quedan Tumbados por los fuertes vientos.",
    "textoConversacion": "Una tormenta (literal o figurada) eclipsa esta conversación. Los PNJs empiezan a perder la paciencia con la discusión.",
    "textoEmpresa": "Se avecina una tormenta inesperada. Os estáis quedando sin tiempo para completar este empeño."
  },
  {
    "id": "complicacion-crisis-de-moral",
    "tipo": "complicacion",
    "titulo": "Crisis de moral",
    "textoCombate": "Te das cuenta de que el objetivo de tu último ataque no merece morir. Antes de volver a atacarlo, tienes que gastar 2 puntos de concentración.",
    "textoConversacion": "Hasta el final de esta escena, si superas una prueba de Engaño o Intimidación, pierdes 1d4 puntos de concentración.",
    "textoEmpresa": "Te das cuenta de que, si este empeño tiene éxito, una persona inocente sufrirá."
  },
  {
    "id": "complicacion-ira-divina",
    "tipo": "complicacion",
    "titulo": "Ira divina",
    "textoCombate": "Tienes una visión de destrucción apocalíptica. Aún conmocionado, pierdes tu siguiente ▶.",
    "textoConversacion": "Un personaje implicado en esta conversación se opone a ti de manera apasionada. Obtiene una ventaja en su siguiente prueba contra ti.",
    "textoEmpresa": "Odium (o uno de sus agentes) se percata de vuestro empeño actual."
  },
  {
    "id": "complicacion-leyes-estrictas",
    "tipo": "complicacion",
    "titulo": "Leyes estrictas",
    "textoCombate": "Tus acciones han quebrantado las leyes locales. Si en 2d4 turnos todavía estás luchando, tres guardias furiosos vienen a detenerte.",
    "textoConversacion": "A menos que tengas pericia en Códigos legales, tu próxima contribución en la conversación tiene que ser una prueba de Saber para recordar una ley relevante.",
    "textoEmpresa": "Para tener éxito en este empeño tienes que cometer un delito."
  },
  {
    "id": "complicacion-llorar-mientras-matas",
    "tipo": "complicacion",
    "titulo": "Llorar mientras matas",
    "textoCombate": "Pierdes 1 punto de concentración por cada personaje que tus aliados o tú hayáis matado en esta escena.",
    "textoConversacion": "Para el resto de esta escena, sufres una desventaja en las pruebas que apelen al optimismo o al idealismo de un personaje.",
    "textoEmpresa": "A menos que gastes 2 puntos de concentración para resistirte a la influencia, te abruman pensamientos oscuros y te saltas tu próxima contribución."
  },
  {
    "id": "complicacion-paranoia",
    "tipo": "complicacion",
    "titulo": "Paranoia",
    "textoCombate": "Te asaltan pensamientos angustiosos. A menos que gastes 2 puntos de concentración para resistirte, quedas Aturdido hasta el final de tu próximo turno.",
    "textoConversacion": "La persona con la que tratas pasa a sospechar de ti y se resiste de manera automática a tus pruebas de Persuasión sin gastar concentración.",
    "textoEmpresa": "Distraído por las extrañas sombras que ves a tu alrededor, te saltas tu próxima contribución a este empeño."
  },
  {
    "id": "complicacion-superado",
    "tipo": "complicacion",
    "titulo": "Superado",
    "textoCombate": "Un enemigo, o un terreno cambiante, te obliga a moverte a una zona de la batalla separada de tus aliados.",
    "textoConversacion": "Un PNJ nuevo se incorpora a la escena y apoya a tus oponentes.",
    "textoEmpresa": "Mientras estabas distraído con este empeño, unos PNJs hostiles se han juntado para oponerse a ti."
  },
  {
    "id": "complicacion-pandemonio",
    "tipo": "complicacion",
    "titulo": "Pandemonio",
    "textoCombate": "Un adversario inesperado, como un sabueso-hacha o un espinablanca, se une al combate. Es hostil para ambos bandos.",
    "textoConversacion": "El caos cercano hace que los PNJs de tu conversación pierdan la paciencia y, para bien o para mal, se vayan.",
    "textoEmpresa": "A causa de un alboroto repentino, todos los personajes de la escena sufren una desventaja en las pruebas cognitivas hasta el final de tu próximo turno."
  },
  {
    "id": "oportunidad-valentia",
    "tipo": "oportunidad",
    "titulo": "Valentía",
    "textoCombate": "Hasta el final de tu próximo turno, obtienes una ventaja en las pruebas de Disciplina e Intimidación.",
    "textoConversacion": "Hasta el final de esta escena, resistirte a la influencia solo te cuesta 1 punto de concentración.",
    "textoEmpresa": "Hasta el final de esta escena, después de que fracases en una prueba, recuperas 1 punto de concentración."
  },
  {
    "id": "oportunidad-prestar-apoyo",
    "tipo": "oportunidad",
    "titulo": "Prestar apoyo",
    "textoCombate": "Un aliado en tu cercanía puede usar ▶ en su próximo turno para obtener los beneficios de la acción Recuperarse, tirando su dado de recuperación con una ventaja.",
    "textoConversacion": "Un personaje al que puedes influir obtiene los beneficios de la acción Recuperarse (no requiere acción).",
    "textoEmpresa": "Hasta el final de esta escena, obtienes una ventaja en pruebas para curar o brindar consuelo a otros personajes."
  },
  {
    "id": "oportunidad-llamada-a-las-armas",
    "tipo": "oportunidad",
    "titulo": "Llamada a las armas",
    "textoCombate": "Elige a un aliado al que puedas influir. Obtiene una ▶ adicional en su próximo turno.",
    "textoConversacion": "En tu próxima contribución, si superas una prueba de Liderazgo, tu objetivo tendrá que gastar 1 punto de concentración adicional para resistirse a tu influencia.",
    "textoEmpresa": "Tu empeño es observado por alguien que encuentra tus esfuerzos impresionantes e inspiradores."
  },
  {
    "id": "oportunidad-contra-todo-pronostico",
    "tipo": "oportunidad",
    "titulo": "Contra todo pronóstico",
    "textoCombate": "Si dos o más enemigos están a 1,5 m o menos de ti, obtienes una ventaja en las pruebas de ataque hasta el final de tu próximo turno.",
    "textoConversacion": "Un aliado y tú elegís obtener el estado Resuelto.",
    "textoEmpresa": "Para el resto de esta escena, antes de que un aliado o tú sufráis una desventaja podrás gastar 1 punto de concentración para cancelarla."
  },
  {
    "id": "oportunidad-vigilante",
    "tipo": "oportunidad",
    "titulo": "Vigilante",
    "textoCombate": "Hasta el final de esta escena, tus reacciones de Esquivar y Acometida reactiva costarán 1 punto menos de concentración.",
    "textoConversacion": "Te percatas de algo significativo que te ayudará en una escena futura.",
    "textoEmpresa": "Hasta el final de esta escena, obtienes una ventaja en las pruebas de Percepción y Perspicacia."
  },
  {
    "id": "oportunidad-union",
    "tipo": "oportunidad",
    "titulo": "Unión",
    "textoCombate": "Todos los aliados a los que puedas influir pueden usar una ↩ inmediatamente para recuperar 1d4 puntos de salud, de concentración o de Investidura.",
    "textoConversacion": "Los glorispren te rodean. Hasta el final de esta escena, obtienes una ventaja en las pruebas para unir a las personas y buscar puntos en común.",
    "textoEmpresa": "La próxima vez que superes una prueba, todos los aliados que puedan sentirte obtienen una ventaja en su próxima prueba."
  },
  {
    "id": "oportunidad-irrompible",
    "tipo": "oportunidad",
    "titulo": "Irrompible",
    "textoCombate": "Tu valor de desvío aumenta en 3 hasta el final de tu próximo turno.",
    "textoConversacion": "Hasta el final de esta escena, tus Defensas cognitiva y espiritual aumentan en 2.",
    "textoEmpresa": "Hasta el final de esta escena, obtienes una ventaja en las pruebas de Disciplina y Liderazgo."
  },
  {
    "id": "oportunidad-enemigo-jurado",
    "tipo": "oportunidad",
    "titulo": "Enemigo jurado",
    "textoCombate": "Elige a un enemigo. En tu próximo turno, tu primer impacto o rasguño contra él infligirá un dado de daño adicional.",
    "textoConversacion": "Elige a un oponente. Hasta el final de esta escena, no tratará de resistirse a la influencia de ningún personaje que no seas tú.",
    "textoEmpresa": "Elige a un enemigo con el que te hayas topado con anterioridad. Obtienes una ventaja en las pruebas para encontrarlo o estudiarlo."
  },
  {
    "id": "oportunidad-vinculo-jurado",
    "tipo": "oportunidad",
    "titulo": "Vínculo jurado",
    "textoCombate": "Elige a un personaje al que ames. Hasta el final de esta escena, mientras esté en tu cercanía, su Defensa física aumentará en 2.",
    "textoConversacion": "Los pasionspren cristalizan a tu alrededor. Hasta el final de esta escena, obtienes una ventaja en las pruebas que apelen a juramentos e Ideales.",
    "textoEmpresa": "Pronto recibirás buenas noticias sobre tu cónyuge, tu pareja o alguien con quien hayas jurado un vínculo."
  },
  {
    "id": "oportunidad-pausa-en-la-tormenta",
    "tipo": "oportunidad",
    "titulo": "Pausa en la tormenta",
    "textoCombate": "Las tornas se han vuelto en esta batalla. Tus enemigos empiezan a retirarse o cambian a una táctica más defensiva.",
    "textoConversacion": "Hay un momento de calma en la conversación, así que puedes recomponerte. Puedes saltarte tu próxima contribución para recuperar 1d6 puntos de concentración o de salud.",
    "textoEmpresa": "Una amenaza se retira de la escena, lo cual reduce el peligro para tus aliados y para ti."
  },
  {
    "id": "oportunidad-aliados-incondicionales",
    "tipo": "oportunidad",
    "titulo": "Aliados incondicionales",
    "textoCombate": "Hasta el final de esta escena, tus aliados no gastarán concentración al usar la acción Ayudar contigo.",
    "textoConversacion": "Elige a 1d6 aliados a los que puedas influir. Cada uno de ellos recupera 1 punto de concentración.",
    "textoEmpresa": "Gracias a tus esfuerzos en esta escena, o bien obtienes un nuevo aliado, o bien refuerzas tu vínculo con un aliado que ya tenías."
  },
  {
    "id": "oportunidad-posicion-ventajosa",
    "tipo": "oportunidad",
    "titulo": "Posición ventajosa",
    "textoCombate": "Hasta el final de tu próximo turno, tus pruebas obtendrán una ventaja cuando tomes como objetivo a un personaje cuya posición esté por debajo de la tuya.",
    "textoConversacion": "Alguien está observando esta conversación, y su opinión sobre ti acaba de mejorar.",
    "textoEmpresa": "La próxima vez que superes una prueba de Percepción en este empeño, tu éxito contará como dos."
  },
  {
    "id": "oportunidad-sembrar-discrepancias",
    "tipo": "oportunidad",
    "titulo": "Sembrar discrepancias",
    "textoCombate": "Dos de tus enemigos empiezan a discutir. Con un poco más de Engaño o Persuasión, podrían llegar a enfrentarse el uno al otro.",
    "textoConversacion": "Tu contribución para esta conversación provoca un desacuerdo entre dos PNJs.",
    "textoEmpresa": "Hasta el final de esta escena, obtienes una ventaja en las pruebas que provoquen el caos o que hagan que tus enemigos no se pongan de acuerdo."
  },
  {
    "id": "oportunidad-aliado-reticente",
    "tipo": "oportunidad",
    "titulo": "Aliado reticente",
    "textoCombate": "Elige a un aliado. Hasta el final de esta escena, obtienes una ↩ adicional cada turno que solo puedes usar para Ayudar a dicho aliado.",
    "textoConversacion": "Elige a un personaje con el que hayas tenido un encontronazo en el pasado. Hasta el final de esta escena, obtienes una ventaja en las pruebas relacionadas con él.",
    "textoEmpresa": "Te topas con un PNJ que en el pasado fue de poca ayuda o se enfrentó a ti. Esta vez te ayuda de forma inesperada."
  },
  {
    "id": "oportunidad-aventajar",
    "tipo": "oportunidad",
    "titulo": "Aventajar",
    "textoCombate": "Hasta el final de tu próximo turno, tu movimiento no provocará Acometidas reactivas.",
    "textoConversacion": "En tu próxima contribución, si superas una prueba de Engaño, tu objetivo tendrá que gastar 1 punto de concentración adicional para resistirse a tu influencia.",
    "textoEmpresa": "La próxima vez que superes una prueba de Agilidad o de Sigilo en este empeño, tu éxito contará como dos."
  },
  {
    "id": "oportunidad-planificacion-cuidadosa",
    "tipo": "oportunidad",
    "titulo": "Planificación cuidadosa",
    "textoCombate": "Obtienes inmediatamente un ▶ adicional, que solo puedes utilizar para hacer una prueba de una habilidad cognitiva.",
    "textoConversacion": "Has hecho los deberes. Hasta el final de esta escena obtienes los beneficios de una pericia no de especialista adicional a tu elección.",
    "textoEmpresa": "Rebuscas en tu bolsillo o mochila y encuentras el objeto adecuado para este empeño en particular."
  },
  {
    "id": "oportunidad-otro-intento",
    "tipo": "oportunidad",
    "titulo": "Otro intento",
    "textoCombate": "Puedes usar ▶ en tu próximo turno para obtener los beneficios de la acción Recuperarse, tirando tu dado de recuperación con una ventaja.",
    "textoConversacion": "La persona con la que tratas cambia de opinión y te da otra oportunidad para presentar tus argumentos.",
    "textoEmpresa": "La próxima vez que falles una prueba en este empeño, podrás gastar 2 puntos de concentración para ignorar el fallo."
  },
  {
    "id": "oportunidad-armonia",
    "tipo": "oportunidad",
    "titulo": "Armonía",
    "textoCombate": "Un enemigo te empieza a respetar y rechaza luchar contra ti hasta el final de esta escena, a menos que tú lo ataques primero.",
    "textoConversacion": "Elige a un PNJ que se haya resistido a tu influencia recientemente. Hasta el final de esta escena, no podrá gastar concentración para resistirse a tu influencia.",
    "textoEmpresa": "Recuerdas un hecho útil que aprendiste de un enemigo. Esto cuenta como un éxito para el empeño actual."
  },
  {
    "id": "oportunidad-salto-de-fe",
    "tipo": "oportunidad",
    "titulo": "Salto de fe",
    "textoCombate": "Puedes saltar inmediatamente hacia arriba en la mitad de tu valor de movimiento como ▷ sin hacer una prueba ni provocar Acometidas reactivas.",
    "textoConversacion": "Un aliado entra en escena de manera inesperada justo en el momento oportuno.",
    "textoEmpresa": "Hasta el final de esta escena, obtienes una ventaja cuando hagas una prueba usando una habilidad en la que no tienes grados."
  },
  {
    "id": "oportunidad-segunda-racion",
    "tipo": "oportunidad",
    "titulo": "Segunda ración",
    "textoCombate": "Reafirmado por una comida deliciosa, puedes recuperarte de 1d6 de salud (no requiere acción).",
    "textoConversacion": "El camino más directo al corazón de un PNJ es a través de su estómago... y resulta que tienes algo que le parecerá delicioso.",
    "textoEmpresa": "Si pasas tu próximo turno animando a un aliado al que puedas influir, este podrá hacer una contribución adicional durante esa misma ronda."
  },
  {
    "id": "oportunidad-campo-de-pruebas",
    "tipo": "oportunidad",
    "titulo": "Campo de pruebas",
    "textoCombate": "Hasta el final de esta escena, obtienes una ventaja en los ataques contra personajes que tengan más salud que tú",
    "textoConversacion": "Hasta el final de tu próxima contribución, obtienes el estado Concentrado.",
    "textoEmpresa": "Hasta el final de esta escena, cuando hagas una prueba de habilidad que otro personaje haya fallado en esta escena, obtienes una ventaja."
  },
  {
    "id": "oportunidad-ayuda-de-spren",
    "tipo": "oportunidad",
    "titulo": "Ayuda de spren",
    "textoCombate": "Si tu acción actual es heroica, puedes recuperar 1d4 puntos de concentración o Investidura inmediatamente.",
    "textoConversacion": "Tu spren Radiante se da cuenta de algo útil acerca de un PNJ, o un emocispren revela los verdaderos sentimientos de un PNJ.",
    "textoEmpresa": "Un spren Radiante acude en tu ayuda con potenciación sutil, pero efectiva."
  },
  {
    "id": "oportunidad-hallazgo-afortunado",
    "tipo": "oportunidad",
    "titulo": "Hallazgo afortunado",
    "textoCombate": "Un objeto cerca de ti sería perfecto como arma improvisada. Obtienes una ventaja en tu próximo ataque con él.",
    "textoConversacion": "Descubres un objeto o una información que hace que la escena tome una dirección positiva.",
    "textoEmpresa": "Mientras perseguías otro objetivo, encuentras por casualidad un objeto útil que vale al menos 50 marcos."
  },
  {
    "id": "oportunidad-a-la-carga",
    "tipo": "oportunidad",
    "titulo": "¡A la carga!",
    "textoCombate": "Hasta el final de tu próximo turno, todos tus ataques se benefician del rasgo de arma Inercia.",
    "textoConversacion": "En tu próxima contribución, si superas una prueba de Intimidación, tu objetivo tendrá que gastar 1 punto de concentración adicional para resistirse a tu influencia.",
    "textoEmpresa": "Hasta el final de esta escena, obtienes una ventaja en las pruebas de Agilidad y Atletismo."
  },
  {
    "id": "oportunidad-audacia",
    "tipo": "oportunidad",
    "titulo": "Audacia",
    "textoCombate": "Hasta el final de esta escena, obtienes una ventaja en las pruebas de Engaño.",
    "textoConversacion": "La próxima vez que alguien se percate de que mientes, le hace divertirse más que enfadarse.",
    "textoEmpresa": "Hasta el final de esta escena, cuando trates de hacer algo arriesgado o atrevido, obtendrás una ventaja en las tiradas del dado de trama."
  },
  {
    "id": "oportunidad-mente-aguda",
    "tipo": "oportunidad",
    "titulo": "Mente aguda",
    "textoCombate": "Puedes predecir las acciones probables de un enemigo. Obtienes una ventaja en Acometidas reactivas contra él hasta tu próximo turno.",
    "textoConversacion": "Hasta el final de esta escena, obtienes una ventaja en las pruebas de Deducción y Saber.",
    "textoEmpresa": "Aprovechando materiales disponibles, puedes construir rápidamente un objeto que ayude con el empeño actual."
  }
] as const;
