BEGIN;

-- CreateEnum
CREATE TYPE "TipoObjeto" AS ENUM ('Arma', 'Armadura', 'Fabrial', 'Equipo', 'Moneda', 'Recompensa');

-- CreateTable
CREATE TABLE "Objeto" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "tipo" "TipoObjeto" NOT NULL,
    "imagen" TEXT NOT NULL,
    "descripcion" TEXT,
    "reglas" TEXT,
    "objetoInvestido" BOOLEAN NOT NULL DEFAULT false,
    "ilustradorOriginal" TEXT,
    "derechosOriginales" TEXT,

    CONSTRAINT "Objeto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Arma" (
    "objetoId" TEXT NOT NULL,
    "habilidad" TEXT NOT NULL,
    "cantidadDados" INTEGER NOT NULL,
    "carasDado" INTEGER NOT NULL,
    "tipoDeDanio" TEXT NOT NULL,
    "alcance" TEXT NOT NULL,
    "pericia" TEXT,
    "manosNecesarias" INTEGER NOT NULL,
    "manosConPericia" INTEGER NOT NULL,

    CONSTRAINT "Arma_pkey" PRIMARY KEY ("objetoId")
);

-- CreateTable
CREATE TABLE "Armadura" (
    "objetoId" TEXT NOT NULL,
    "desvio" INTEGER NOT NULL,
    "cargas" INTEGER,

    CONSTRAINT "Armadura_pkey" PRIMARY KEY ("objetoId")
);

-- CreateTable
CREATE TABLE "Fabrial" (
    "objetoId" TEXT NOT NULL,
    "cargas" INTEGER NOT NULL,

    CONSTRAINT "Fabrial_pkey" PRIMARY KEY ("objetoId")
);

-- CreateTable
CREATE TABLE "Moneda" (
    "objetoId" TEXT NOT NULL,
    "marcos" INTEGER NOT NULL,
    "soloReverso" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Moneda_pkey" PRIMARY KEY ("objetoId")
);

-- CreateTable
CREATE TABLE "Recompensa" (
    "objetoId" TEXT NOT NULL,
    "rango" INTEGER NOT NULL,

    CONSTRAINT "Recompensa_pkey" PRIMARY KEY ("objetoId")
);

-- CreateTable
CREATE TABLE "Rasgo" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,

    CONSTRAINT "Rasgo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ObjetoRasgo" (
    "objetoId" TEXT NOT NULL,
    "rasgoId" TEXT NOT NULL,
    "deExperto" BOOLEAN NOT NULL,
    "orden" INTEGER NOT NULL,
    "texto" TEXT NOT NULL,

    CONSTRAINT "ObjetoRasgo_pkey" PRIMARY KEY ("objetoId","deExperto","orden")
);

-- CreateIndex
CREATE UNIQUE INDEX "Rasgo_nombre_key" ON "Rasgo"("nombre");

-- CreateIndex
CREATE INDEX "ObjetoRasgo_rasgoId_deExperto_idx" ON "ObjetoRasgo"("rasgoId", "deExperto");

-- AddForeignKey
ALTER TABLE "Arma" ADD CONSTRAINT "Arma_objetoId_fkey" FOREIGN KEY ("objetoId") REFERENCES "Objeto"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Armadura" ADD CONSTRAINT "Armadura_objetoId_fkey" FOREIGN KEY ("objetoId") REFERENCES "Objeto"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Fabrial" ADD CONSTRAINT "Fabrial_objetoId_fkey" FOREIGN KEY ("objetoId") REFERENCES "Objeto"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Moneda" ADD CONSTRAINT "Moneda_objetoId_fkey" FOREIGN KEY ("objetoId") REFERENCES "Objeto"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Recompensa" ADD CONSTRAINT "Recompensa_objetoId_fkey" FOREIGN KEY ("objetoId") REFERENCES "Objeto"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ObjetoRasgo" ADD CONSTRAINT "ObjetoRasgo_objetoId_fkey" FOREIGN KEY ("objetoId") REFERENCES "Objeto"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ObjetoRasgo" ADD CONSTRAINT "ObjetoRasgo_rasgoId_fkey" FOREIGN KEY ("rasgoId") REFERENCES "Rasgo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "Arma" ADD CHECK ("manosNecesarias" IN (1, 2) AND "manosConPericia" IN (1, 2)),
    ADD CHECK ("cantidadDados" > 0 AND "carasDado" IN (4, 6, 8, 10, 12, 20));
ALTER TABLE "Armadura" ADD CHECK ("desvio" >= 0 AND "cargas" > 0);
ALTER TABLE "Fabrial" ADD CHECK ("cargas" > 0);
ALTER TABLE "Recompensa" ADD CHECK ("rango" > 0);
ALTER TABLE "Moneda" ADD CHECK ("marcos" > 0);

-- Carga inicial de las cartas y sus propiedades consultables.

INSERT INTO "Objeto" ("id", "nombre", "tipo", "imagen", "descripcion", "reglas", "objetoInvestido", "ilustradorOriginal", "derechosOriginales") VALUES
    ('alertador', 'Alertador', 'Fabrial', 'ilustraciones/alertador.svg', 'Este fabrial de bronce contiene un heliodoro y está colocado sobre tres patas telescópicas.', 'Mientras está activo, un alertador detecta la presencia de una persona, objeto, tipo de spren o fenómeno Investido en particular, parpadeando si se encuentra dentro de su radio. La condición de activación y el radio del alertador se establecen al fabricarlo, pero se pueden restablecer superando una prueba de Manufactura CD 20. Consume 1 carga por cada día que está activo.', false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('dolorial-reductor', 'Dolorial (reductor)', 'Fabrial', 'ilustraciones/dolorial-reductor.svg', 'Los doloriales reductores disminuyen la sensación de dolor del usuario. Este dispositivo de latón tiene “patas” con resorte, similares a garras, que se cierran sobre la extremidad del usuario para absorber el dolor.', 'Antes de sufrir daño mientras llevas este dolorial, puedes usar una [reacción] y gastar 1 carga para reducir el daño en 1d4.', false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('moldeador-de-almas', 'Moldeador de almas', 'Fabrial', 'ilustraciones/moldeador-de-almas.svg', 'Este antiguo dispositivo, que se lleva en la mano, contiene tres gemas unidas por cadenas de metal.', 'Los moldeadores de almas transforman la materia en una de las Diez Esencias. La mayoría de ellos producen una sola Esencia, pero algunos pueden crear dos o tres.
Puedes activar la potencia de Transformación (MAT, Cap. 6) sobre un objeto que el moldeador de almas esté tocando, con estos cambios:
• Gasta cargas en lugar de Investidura.
• Transformas los materiales solo en la Esencia vinculada con el moldeador de almas.
• Si no tienes grados en Transformación, la magnitud de potencia máxima es Pequeña (0,75 m), y usas la puntuación de Voluntad para la prueba de Transformación.
La DJ puede gastar [complicación] de esta prueba para romper una de las gemas del moldeador de almas, que no se puede volver a usar hasta que esa gema sea reemplazada.', false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('amatista-luz-del-vacio', 'Amatista (luz del vacío)', 'Recompensa', 'ilustraciones/amatista-luz-del-vacio.svg', 'Una luz violeta oscura se arremolina en el interior de esta excelente gema. Los cantores Fusionados y Regios pueden usar esta luz para alimentar sus capacidades Investidas.', 'Un personaje con la capacidad de usar luz del vacío puede usar la acción Absorber luz para vaciar la amatista de luz del vacío y recuperar su Investidura.
Cuando se ha usado de esta manera, se convierte en una amatista común que se puede usar como gema de fabrial para un fabrial único de rango 1 (consulta “Invención de fabriales únicos”, MAT Cap. 7).', false, 'Sami Rytkönen', '© 2025 BWG Y DRAGONSTEEL'),
    ('esferas-80-marcos', 'Esferas (80 marcos)', 'Moneda', 'ilustraciones/esferas-80-marcos.svg', NULL, NULL, false, NULL, NULL),
    ('esferas-30-marcos', 'Esferas (30 marcos)', 'Moneda', 'ilustraciones/esferas-30-marcos.svg', NULL, NULL, false, NULL, NULL),
    ('esferas-1000-marcos', 'Esferas (1,000 marcos)', 'Moneda', 'ilustraciones/esferas-1000-marcos.svg', 'Un tesoro de esferas de esmeralda.', NULL, false, 'Sonderflex Studio', '© 2025 BWG Y DRAGONSTEEL'),
    ('drenador', 'Drenador', 'Fabrial', 'ilustraciones/drenador.svg', 'Los drenadores absorben la luz tormentosa, generalmente de gemas infusas, para atenuar su brillo con fines estéticos. Este prototipo experimental es mucho más efectivo.', 'Mientras el drenador no esté completamente cargado, podrás tocar con él un objeto o personaje Investido o infundido con la acción Interactuar. El objetivo pierde 2 puntos de Investidura o cargas, y el drenador obtiene 2 cargas.
Para seleccionar a un personaje reticente, o un objeto sostenido por uno, debes superar una prueba de Agilidad contra su Defensa física.
Cuando está cargado, este fabrial puede vaciarse con un diapasón, con un Radiante que recupera 1 punto de Investidura por carga, o dejando que la Investidura se desvanezca a lo largo de 5 días.', false, 'Florian Stitz', '© 2025 BWG Y DRAGONSTEEL'),
    ('vinculacanias', 'Vinculacañas', 'Fabrial', 'ilustraciones/vinculacanias.svg', 'Las vinculacañas, utensilios de escritura con un rubí fijado en la parte superior, vienen en pares. Cuando el portador de una de ellas gira su rubí, el de la vinculacaña emparejada parpadea. Después de que el otro portador gire su propio rubí, el movimiento de las dos se enlaza, lo que permite la comunicación a largas distancias. Esto requiere ubicaciones fijas.', 'Mientras las dos vinculacañas emparejadas están activas, su movimiento se vincula, lo que permite la comunicación escrita instantánea entre ambos portadores.
Cada vinculacaña de la pareja lleva la cuenta de sus cargas por separado. Una gasta 1 carga por cada 5 días que está activa.', false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('botella', 'Botella', 'Equipo', 'ilustraciones/botella.svg', 'Esta botella de cristal de calidad, estampada con el símbolo del vino zafiro, contiene un líquido cerúleo de dulce aroma.', NULL, false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('libro', 'Libro', 'Equipo', 'ilustraciones/libro.svg', 'Este libro está repleto de conocimientos sobre un tema específico, como, por ejemplo, una época histórica, ingeniería, biología, arquitectura o la fabricación de un tipo específico de fabrial.', 'Cuando dispones de tiempo para consultar este libro mientras haces una prueba relacionada con tu atributo Intelecto, se considera que tienes pericia en el tema.', false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('calorial', 'Calorial', 'Fabrial', 'ilustraciones/calorial.svg', 'Comúnmente conocidos como calentadores, los caloriales generan calor para diversos fines. Este contiene un rubí brillante en una jaula de peltre.', 'Puedes usar la acción Interactuar para activar el calorial o ajustar su radio e intensidad. Consume cargas según el calor configurado: 1 carga al día para un calor ambiental suave o 1 carga por hora si se configura a una temperatura lo suficientemente alta para actividades como cocinar y herrería.
Si un personaje toca el calorial mientras está activo, salvo que sea para ajustarlo o desactivarlo, sufre 1d6 de daño por energía.', false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('brazalete-emocional', 'Brazalete emocional', 'Fabrial', 'ilustraciones/brazalete-emocional.svg', 'Las pequeñas gemas del brazalete emocional, engastadas en una muñequera de bronce, parpadean o cambian de color en presencia de diferentes emociones.', 'Mientras llevas puesto este brazalete, puedes gastar 1 carga como [acción gratuita] para obtener una ventaja en una prueba de Perspicacia contra un personaje situado a 3 metros o menos.', false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('dolorial-aumentador', 'Dolorial (aumentador)', 'Fabrial', 'ilustraciones/dolorial-aumentador.svg', 'Los doloriales aumentadores incrementan la sensación de dolor del objetivo. El mango curvo de este dispositivo acaba en tres “dientes” de zinc que transmiten la sensación de dolor al ser tocado por el dolorial.', 'Al impactar con esta arma, puedes gastar 1 carga para añadir tu modificador de habilidad al daño una vez adicional.', false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('chispero', 'Chispero', 'Equipo', 'ilustraciones/chispero.svg', 'Los herdazianos pueden pasar rápidamente sus uñas cristalinas por un chispero, a menudo usado como joya u otro tipo de adorno, para obtener una chispa.', 'Un personaje herdaziano puede usarlo como pedernal y acero, realizando la acción Interactuar para encender abundante combustible en su cercanía. Iniciar un fuego en circunstancias más desafiantes puede requerir 1 minuto o más.', false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('reloj-fabrial', 'Reloj fabrial', 'Fabrial', 'ilustraciones/reloj-fabrial.svg', 'Los relojes fabriales más grandes pueden anunciar la hora cuando están instalados en un edificio, mientras que las versiones más pequeñas pueden usarse como joyas.', 'Mientras está activo, un reloj fabrial registra y muestra la hora con precisión. Consume 1 carga por cada 5 días de actividad.', false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('arcon', 'Arcón', 'Equipo', 'ilustraciones/arcon.svg', 'Este recipiente de madera, de al menos 170 litros de capacidad, puede proteger objetos frágiles o valiosos de la intemperie. Al adquirirlo, contiene dos mudas de ropa común, un juego de suministros quirúrgicos, cinco dosis de antiséptico débil, una pluma de escribir, un bote de tinta, cinco hojas de pergamino, cinco velas, un pedernal y acero, tres botellas de cristal vacías, un diapasón, una flauta y una balanza.', NULL, false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('esferas-10-marcos', 'Esferas (10 marcos)', 'Moneda', 'ilustraciones/esferas-10-marcos.svg', 'Un puñado de esferas de diamante.', NULL, false, 'Sonderflex Studio', '© 2025 BWG Y DRAGONSTEEL'),
    ('comida', 'Comida', 'Equipo', 'ilustraciones/comida.svg', 'Grano de lavis envuelto en carne de cerdo seca y cocido al vapor en hojas de tocopeso para aportar humedad y sabor. Estos pasteles de lavis son un plato caliente, sustancioso y refrescante.', NULL, false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('esferas-500-marcos', 'Esferas (500 marcos)', 'Moneda', 'ilustraciones/esferas-500-marcos.svg', 'Una pequeña fortuna de esferas de zafiro y amatista.', NULL, false, 'Sonderflex Studio', '© 2025 BWG Y DRAGONSTEEL'),
    ('cuerda', 'Cuerda', 'Equipo', 'ilustraciones/cuerda.svg', 'Hecha de sedamarina o, con menos frecuencia, de fibras de lavis o de rocabrote, la cuerda se puede cortar y atar para cambiar su longitud según sea necesario.', 'Esta cuerda de 15 metros se puede cortar infligiéndole 2 de daño o destrozar superando una prueba de Atletismo CD 20.', false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('suministros-quirurgicos', 'Suministros quirúrgicos', 'Equipo', 'ilustraciones/suministros-quirurgicos.svg', 'Bolsa o caja que contiene vendas, ungüentos, férulas y otros suministros médicos.', 'Este cofre contiene suministros para 10 usos. Cuando haces una prueba de Medicina para tratar a un personaje herido o usas estos suministros de cualquier otra manera, puedes gastar un uso para obtener una ventaja en la prueba.', false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('alabarda', 'Alabarda', 'Arma', 'ilustraciones/alabarda.svg', 'Con un mango de más de dos metros de largo y una hoja ancha, un portador con el entrenamiento adecuado puede usar esta alabarda para controlar una amplia franja del campo de batalla.', NULL, false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('espada-larga', 'Espada larga', 'Arma', 'ilustraciones/espada-larga.svg', 'De casi un metro de largo, estas espadas son las favoritas de los aspirantes a duelista alezi que se entrenan para empuñar algún día una hoja esquirlada. Cuando por fin pueden blandir una espada larga con eficacia a una mano, saben que están listos.', NULL, false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('jabalina', 'Jabalina', 'Arma', 'ilustraciones/jabalina.svg', 'De más o menos 1,5 metros de largo y con una hoja estrecha en la punta, esta arma está diseñada para cortar el aire al ser lanzada, a la vez que sigue siendo lo suficientemente resistente como para funcionar en el combate cuerpo a cuerpo.', NULL, false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('hacha', 'Hacha', 'Arma', 'ilustraciones/hacha.svg', 'Diseñada tanto para golpes directos como para ser arrojada, esta hacha de hoja curva es lo suficientemente ligera como para empuñarla fácilmente junto con otra arma con el entrenamiento adecuado.', NULL, false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('cuchillo-de-raysio', 'Cuchillo de raysio', 'Arma', 'ilustraciones/cuchillo-de-raysio.svg', 'Este cuchillo perversamente bello hecho de metal blanco dorado tiene una esmeralda perfecta engastada en su pomo.', 'Drenar Investidura. Al impactar, el objetivo pierde 1 punto de Investidura.
Extraer alma. Si una sombra cognitiva con cuerpo físico queda reducida a 0 de salud y sufre una lesión debido a esta arma, muere de inmediato y su alma queda capturada en la esmeralda. Hasta que se libera su alma, no puede volver renacer ni escapar al Reino Cognitivo, y finalmente se desvanecerá (destruyéndola permanentemente).', false, 'Steven Shan', '© 2025 BWG Y DRAGONSTEEL'),
    ('daga-de-bandido', 'Daga de bandido', 'Arma', 'ilustraciones/daga-de-bandido.svg', 'Este cuchillo con un glifo grabado está hecho a partir de una punta de lanza rota con el mango restante envuelto en cuero.', NULL, false, 'Steven Shan', '© 2025 BWG Y DRAGONSTEEL'),
    ('mandoble', 'Mandoble', 'Arma', 'ilustraciones/mandoble.svg', 'Esta espada tiene doble filo, mide por encima de un metro y medio de largo y pesa más del doble que una espada larga. Cuando se usa con destreza, este mandoble hace que cada golpe amenace con provocar heridas devastadoras.', NULL, false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('ballesta', 'Ballesta', 'Arma', 'ilustraciones/ballesta.svg', 'Hecha de madera y rematada con láminas de metal curvadas y flexibles, esta ballesta genera mayor fuerza que un arco típico. Aunque también es más lenta de cargar y disparar, un experto puede disparar con precisión letal a los puntos débiles de la armadura de sus oponentes.', NULL, false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('arco-largo', 'Arco largo', 'Arma', 'ilustraciones/arco-largo.svg', 'El arco largo, el arma predilecta de los arqueros de la mayoría de las naciones, tiene una precisión excepcional a largas distancias. Generalmente diseñado para ser ligeramente más alto que su portador, con el entrenamiento adecuado, el alcance y la precisión de este arco permiten disparar en diversos grados de parábola para sortear la cobertura del objetivo.', NULL, false, NULL, NULL),
    ('lanza-larga', 'Lanza larga', 'Arma', 'ilustraciones/lanza-larga.svg', 'Con más de dos metros y medio de largo, esta arma está equilibrada para atacar desde la retaguardia de una línea de lanceros. Su asta reforzada es lo suficientemente robusta como para detener un golpe de espada.', NULL, false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('baston', 'Bastón', 'Arma', 'ilustraciones/baston.svg', 'Este inocuo trozo de madera de dos metros podría confundirse fácilmente con un bastón para caminar. Sin embargo, en manos expertas, puede usarse para protegerse de grupos enteros de oponentes.', NULL, false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('honda', 'Honda', 'Arma', 'ilustraciones/honda.svg', 'Fácil de doblar y de esconder, esta arma a distancia a una mano, hecha de vides de rocabrote o cuero de cerdo ablandado, puede usarse con destreza para lanzar proyectiles en multitud de arcos parabólicos.', NULL, false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('cuchillo', 'Cuchillo', 'Arma', 'ilustraciones/cuchillo.svg', 'Diseñado más para la sutileza que para la confrontación directa, este cuchillo puede llegar a ser mortal en manos de un experto.', NULL, false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('cuero', 'Cuero', 'Armadura', 'ilustraciones/cuero.svg', 'Generalmente hecha de cuero de cerdo reforzado, esta armadura ligera ofrece cierta protección al usuario sin afectar a la maniobrabilidad.', NULL, false, 'Sami Rytkönen', '© 2025 BWG Y DRAGONSTEEL'),
    ('espada-lateral', 'Espada lateral', 'Arma', 'ilustraciones/espada-lateral.svg', 'Una de las favoritas de la nobleza alezi y diseñada para ser desenvainada en cualquier momento, esta espada ligera es lo suficientemente corta como para empuñarla fácilmente junto con otra arma con el entrenamiento adecuado.', NULL, false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('grilletes', 'Grilletes', 'Equipo', 'ilustraciones/grilletes.svg', 'Estos pesados grilletes de metal se pueden usar para inmovilizar a un prisionero o encadenarlo a otra atadura. Si se compran, los grilletes incluyen una llave.', 'Estos grilletes pueden maniatar a un personaje Grande o menor. El personaje se puede liberar superando una prueba de Agilidad CD 25, romperlos superando una prueba de Atletismo CD 25 o infligiéndoles 15 de daño, o forzar su cerradura superando una prueba de Hurto CD 20.', false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('arco-corto', 'Arco corto', 'Arma', 'ilustraciones/arco-corto.svg', 'Con una longitud típica de aproximadamente 1,2 metros, dependiendo de la altura de la persona para la que fue diseñado, un experto puede tensar y disparar rápidamente este arco de baja potencia.', NULL, false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('martillo', 'Martillo', 'Arma', 'ilustraciones/martillo.svg', 'Con un cuerpo de metal de 1,2 metros de largo y empuñadura de cuero, y con la mayor parte de sus 4 kilos concentrados en su cabeza roma, este martillo es capaz de asestar golpes demoledores cuando un experto aprovecha su inercia. Es el arma predilecta de la infantería pesada de muchas naciones.', NULL, false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('maza', 'Maza', 'Arma', 'ilustraciones/maza.svg', 'Con la mayor parte de su peso concentrado en la bola de metal opuesta a su empuñadura, esta arma destaca en manos del guerrero que sabe aprovechar su impulso.', NULL, false, 'Vincent Dutrait', '© 2025 BWG Y DRAGONSTEEL'),
    ('lanza-corta', 'Lanza corta', 'Arma', 'ilustraciones/lanza-corta.svg', 'Con un asta de unos dos metros de largo y una punta ancha, esta lanza es el arma predilecta de la infantería alezi de primera línea. Con el entrenamiento adecuado, suele empuñarse junto con un escudo.', NULL, false, NULL, NULL),
    ('armadura-de-placas-y-malla', 'Armadura de placas y malla', 'Armadura', 'ilustraciones/armadura-de-placas-y-malla.svg', 'Fabricada a partes iguales en cuero y metal, esta pesada armadura protege todo el cuerpo, aunque requiere mucha fuerza para usarla sin comprometer la movilidad.', NULL, false, 'Sami Rytkönen', '© 2025 BWG Y DRAGONSTEEL'),
    ('coraza', 'Coraza', 'Armadura', 'ilustraciones/coraza.svg', 'Favorita de los oficiales militares de todo Roshar, esta armadura está hecha principalmente de cuero, con una coraza y un casco de metal hechos con moldeado de almas para proteger los órganos vitales.', NULL, false, 'Sami Rytkönen', '© 2025 BWG Y DRAGONSTEEL'),
    ('uniforme', 'Uniforme', 'Armadura', 'ilustraciones/uniforme.svg', 'Desde vestimenta militar no combativa hasta ropa que representa la posición en una jerarquía, los uniformes se usan en las numerosas naciones de Roshar para diversos propósitos.', NULL, false, 'Sami Rytkönen', '© 2025 BWG Y DRAGONSTEEL'),
    ('armadura-completa', 'Armadura completa', 'Armadura', 'ilustraciones/armadura-completa.svg', 'Aunque no puede aspirar a igualar la majestuosidad de la armadura esquirlada, los guardias ceremoniales y aristócratas de alto rango de todo Roshar usan esta armadura. El peso de sus placas superpuestas de metal y malla dificulta que pueda usarse con eficacia, a excepción de los guerreros más fuertes.', NULL, false, 'Sami Rytkönen', '© 2025 BWG Y DRAGONSTEEL'),
    ('armadura-esquirlada', 'Armadura esquirlada', 'Armadura', 'ilustraciones/armadura-esquirlada.svg', NULL, 'Cargas (4 cargas). Antes de sufrir daño, puedes gastar una carga para aumentar tu valor de desvío en 10 contra ese daño. Cuando la armadura se queda sin cargas, sufre el rasgo Voluminosa [6] y pierde todos los rasgos siguientes excepto Recarga.
Rompible. Un atacante puede gastar [oportunidad] para hacer que la armadura esquirlada pierda una carga.
Recarga. Restaurar 1 carga cuesta 5 puntos de Investidura o 5 gemas.
Atributos mejorados. Otorga Mejorado [Fuerza +2] y [Velocidad +2].
Protección de capacidad investida. Las pruebas de capacidades Investidas contra ti sufren una desventaja, y tu valor de desvío se aplica a todos los tipos de daño.', true, 'Sami Rytkönen', '© 2025 BWG Y DRAGONSTEEL'),
    ('hoja-esquirlada-de-lilinum', 'Hoja esquirlada de Lilinum', 'Arma', 'ilustraciones/hoja-esquirlada-de-lilinum.svg', 'De casi dos metros de largo, esta hoja de perversa cabeza ganchuda está perfectamente equilibrada. Un rubí engastado en su pomo brilla tenuemente con luz tormentosa.', 'Invocación/Descarte. Una vez vinculada, puedes usar la acción Interactuar para sacar tu hoja esquirlada, pero no se materializa hasta el inicio de tu siguiente turno. Puedes descartarla con un pensamiento.
Lesión espiritual. Cuando su objetivo hace una tirada de lesión, tira contra la tabla Duración de lesiones de hoja esquirlada (MAT, Cap. 7).', true, 'Sami Rytkönen', '© 2025 BWG Y DRAGONSTEEL'),
    ('malla', 'Malla', 'Armadura', 'ilustraciones/malla.svg', 'Compuesta por numerosos anillos metálicos entrelazados, esta armadura destaca por distribuir la fuerza y desviar los impactos de hoja. Con el entrenamiento adecuado, un guerrero puede aprender a compensar su peso.', NULL, false, 'Sami Rytkönen', '© 2025 BWG Y DRAGONSTEEL'),
    ('hoja-esquirlada', 'Hoja esquirlada', 'Arma', 'ilustraciones/hoja-esquirlada.svg', 'De casi dos metros de largo, esta hoja con glifos inscritos es, de alguna manera, lo suficientemente ligera como para sostenerla a una sola mano. Una gema engastada en su pomo brilla tenuemente con luz tormentosa.', 'Invocación/Descarte. Una vez vinculada, puedes usar la acción Interactuar para sacar tu hoja esquirlada, pero no se materializa hasta el inicio de tu siguiente turno. Puedes descartarla con un pensamiento.
Lesión espiritual. Cuando su objetivo hace una tirada de lesión, tira contra la tabla Duración de lesiones de hoja esquirlada (MAT, Cap. 7).', true, 'Sami Rytkönen', '© 2025 BWG Y DRAGONSTEEL'),
    ('esmeralda-gema-de-fabrial', 'Esmeralda (gema de fabrial)', 'Recompensa', 'ilustraciones/esmeralda-gema-de-fabrial.svg', 'Una esmeralda de claridad, corte y calidad excepcionales, que sería apreciada por cualquier artifabriano.', 'Esta esmeralda se puede usar como gema de fabrial para un fabrial único de rango 1 (consulta “Invención de fabriales únicos”, MAT Cap. 7).', false, 'Sami Rytkönen', '© 2025 BWG Y DRAGONSTEEL'),
    ('escudo', 'Escudo', 'Arma', 'ilustraciones/escudo.svg', 'Aunque la infantería suele usarlo como equipo de protección, un experto también puede usar este escudo a una mano, hecho de madera o metal, para golpear entre otros ataques.', NULL, false, 'Sami Rytkönen', '© 2025 BWG Y DRAGONSTEEL');

INSERT INTO "Arma" ("objetoId", "habilidad", "cantidadDados", "carasDado", "tipoDeDanio", "alcance", "pericia", "manosNecesarias", "manosConPericia") VALUES
    ('dolorial-aumentador', 'Armamento ligero', 1, 6, 'vital', 'cuerpo a cuerpo', NULL, 1, 1),
    ('alabarda', 'Armamento pesado', 1, 10, 'laceración', 'cuerpo a cuerpo', NULL, 2, 2),
    ('espada-larga', 'Armamento pesado', 1, 8, 'laceración', 'cuerpo a cuerpo', NULL, 2, 1),
    ('jabalina', 'Armamento ligero', 1, 6, 'laceración', 'cuerpo a cuerpo', NULL, 1, 1),
    ('hacha', 'Armamento pesado', 1, 6, 'laceración', 'cuerpo a cuerpo', NULL, 1, 1),
    ('cuchillo-de-raysio', 'Armamento ligero', 1, 4, 'laceración', 'cuerpo a cuerpo', NULL, 1, 1),
    ('daga-de-bandido', 'Armamento ligero', 1, 4, 'laceración', 'cuerpo a cuerpo', 'cuchillo', 1, 1),
    ('mandoble', 'Armamento pesado', 1, 10, 'laceración', 'cuerpo a cuerpo', NULL, 2, 2),
    ('ballesta', 'Armamento pesado', 1, 8, 'laceración', 'a distancia [30/120]', NULL, 2, 2),
    ('arco-largo', 'Armamento pesado', 1, 6, 'laceración', 'a distancia [45/180]', NULL, 2, 2),
    ('lanza-larga', 'Armamento pesado', 1, 8, 'laceración', 'cuerpo a cuerpo [+1,5]', NULL, 2, 2),
    ('baston', 'Armamento ligero', 1, 6, 'golpe', 'cuerpo a cuerpo', NULL, 2, 2),
    ('honda', 'Armamento ligero', 1, 4, 'golpe', 'a distancia [30/120]', NULL, 1, 1),
    ('cuchillo', 'Armamento ligero', 1, 4, 'laceración', 'cuerpo a cuerpo', NULL, 1, 1),
    ('espada-lateral', 'Armamento ligero', 1, 6, 'laceración', 'cuerpo a cuerpo', NULL, 1, 1),
    ('arco-corto', 'Armamento ligero', 1, 6, 'laceración', 'a distancia [9/36]', NULL, 2, 2),
    ('martillo', 'Armamento pesado', 1, 10, 'golpe', 'cuerpo a cuerpo', NULL, 2, 2),
    ('maza', 'Armamento ligero', 1, 6, 'golpe', 'cuerpo a cuerpo', NULL, 1, 1),
    ('lanza-corta', 'Armamento ligero', 1, 8, 'laceración', 'cuerpo a cuerpo', NULL, 2, 1),
    ('hoja-esquirlada-de-lilinum', 'Armamento pesado', 2, 8, 'espiritual', 'cuerpo a cuerpo', NULL, 1, 1),
    ('hoja-esquirlada', 'Armamento pesado', 2, 8, 'espiritual', 'cuerpo a cuerpo', NULL, 1, 1),
    ('escudo', 'Armamento pesado', 1, 4, 'golpe', 'cuerpo a cuerpo', NULL, 1, 1);

INSERT INTO "Armadura" ("objetoId", "desvio", "cargas") VALUES
    ('cuero', 1, NULL),
    ('armadura-de-placas-y-malla', 3, NULL),
    ('coraza', 2, NULL),
    ('uniforme', 0, NULL),
    ('armadura-completa', 4, NULL),
    ('armadura-esquirlada', 5, 4),
    ('malla', 2, NULL);

INSERT INTO "Fabrial" ("objetoId", "cargas") VALUES
    ('alertador', 5),
    ('dolorial-reductor', 3),
    ('moldeador-de-almas', 5),
    ('drenador', 4),
    ('vinculacanias', 3),
    ('calorial', 5),
    ('brazalete-emocional', 3),
    ('dolorial-aumentador', 3),
    ('reloj-fabrial', 3);

INSERT INTO "Moneda" ("objetoId", "marcos", "soloReverso") VALUES
    ('esferas-80-marcos', 80, true),
    ('esferas-30-marcos', 30, true),
    ('esferas-1000-marcos', 1000, false),
    ('esferas-10-marcos', 10, false),
    ('esferas-500-marcos', 500, false);

INSERT INTO "Recompensa" ("objetoId", "rango") VALUES
    ('amatista-luz-del-vacio', 1),
    ('esmeralda-gema-de-fabrial', 1);

INSERT INTO "Rasgo" ("id", "nombre") VALUES
    ('a-dos-manos', 'A dos manos'),
    ('cuerpo-a-cuerpo', 'cuerpo a cuerpo'),
    ('preparacion-rapida', 'Preparación rápida'),
    ('arrojadiza', 'Arrojadiza'),
    ('indirecta', 'Indirecta'),
    ('mano-secundaria', 'Mano secundaria'),
    ('discreta', 'Discreta'),
    ('mortifera', 'Mortífera'),
    ('cargada', 'Cargada'),
    ('defensiva', 'Defensiva'),
    ('presentable', 'Presentable'),
    ('inercia', 'Inercia'),
    ('voluminosa', 'Voluminosa'),
    ('peligrosa', 'Peligrosa');

INSERT INTO "ObjetoRasgo" ("objetoId", "rasgoId", "deExperto", "orden", "texto") VALUES
    ('alabarda', 'a-dos-manos', false, 0, 'A dos manos'),
    ('alabarda', 'cuerpo-a-cuerpo', true, 0, 'cuerpo a cuerpo [+1,5]'),
    ('espada-larga', 'a-dos-manos', false, 0, 'A dos manos'),
    ('espada-larga', 'preparacion-rapida', false, 1, 'Preparación rápida'),
    ('espada-larga', 'a-dos-manos', true, 0, 'pierde el rasgo A dos manos'),
    ('jabalina', 'arrojadiza', false, 0, 'Arrojadiza [10/40]'),
    ('jabalina', 'indirecta', true, 0, 'Indirecta'),
    ('hacha', 'arrojadiza', false, 0, 'Arrojadiza [6/18]'),
    ('hacha', 'mano-secundaria', true, 0, 'Mano secundaria'),
    ('cuchillo-de-raysio', 'discreta', false, 0, 'Discreta'),
    ('cuchillo-de-raysio', 'arrojadiza', true, 0, 'Arrojadiza [6/18]'),
    ('cuchillo-de-raysio', 'mano-secundaria', true, 1, 'Mano secundaria'),
    ('daga-de-bandido', 'discreta', false, 0, 'Discreta'),
    ('daga-de-bandido', 'arrojadiza', true, 0, 'Arrojadiza [6/18]'),
    ('daga-de-bandido', 'mano-secundaria', true, 1, 'Mano secundaria'),
    ('mandoble', 'a-dos-manos', false, 0, 'A dos manos'),
    ('mandoble', 'mortifera', true, 0, 'Mortífera'),
    ('ballesta', 'a-dos-manos', false, 0, 'A dos manos'),
    ('ballesta', 'cargada', false, 1, 'Cargada [1]'),
    ('ballesta', 'mortifera', true, 0, 'Mortífera'),
    ('arco-largo', 'a-dos-manos', false, 0, 'A dos manos'),
    ('arco-largo', 'indirecta', true, 0, 'Indirecta'),
    ('lanza-larga', 'a-dos-manos', false, 0, 'A dos manos'),
    ('lanza-larga', 'defensiva', true, 0, 'Defensiva'),
    ('baston', 'a-dos-manos', false, 0, 'A dos manos'),
    ('baston', 'discreta', false, 1, 'Discreta'),
    ('baston', 'defensiva', true, 0, 'Defensiva'),
    ('honda', 'discreta', false, 0, 'Discreta'),
    ('honda', 'indirecta', true, 0, 'Indirecta'),
    ('cuchillo', 'discreta', false, 0, 'Discreta'),
    ('cuchillo', 'arrojadiza', true, 0, 'Arrojadiza [6/18]'),
    ('cuchillo', 'mano-secundaria', true, 1, 'Mano secundaria'),
    ('cuero', 'presentable', true, 0, 'Presentable'),
    ('espada-lateral', 'preparacion-rapida', false, 0, 'Preparación rápida'),
    ('espada-lateral', 'mano-secundaria', true, 0, 'Mano secundaria'),
    ('arco-corto', 'a-dos-manos', false, 0, 'A dos manos'),
    ('arco-corto', 'preparacion-rapida', true, 0, 'Preparación rápida'),
    ('martillo', 'a-dos-manos', false, 0, 'A dos manos'),
    ('martillo', 'inercia', true, 0, 'Inercia'),
    ('maza', 'inercia', true, 0, 'Inercia'),
    ('lanza-corta', 'a-dos-manos', false, 0, 'A dos manos'),
    ('lanza-corta', 'a-dos-manos', true, 0, 'pierde el rasgo A dos manos'),
    ('armadura-de-placas-y-malla', 'voluminosa', false, 0, 'Voluminosa [4]'),
    ('armadura-de-placas-y-malla', 'voluminosa', true, 0, 'Voluminosa [3] en lugar de [4]'),
    ('coraza', 'voluminosa', false, 0, 'Voluminosa [3]'),
    ('coraza', 'presentable', true, 0, 'Presentable'),
    ('uniforme', 'presentable', false, 0, 'Presentable'),
    ('armadura-completa', 'voluminosa', false, 0, 'Voluminosa [5]'),
    ('armadura-esquirlada', 'peligrosa', false, 0, 'Peligrosa'),
    ('armadura-esquirlada', 'peligrosa', true, 0, 'pierde el rasgo Peligrosa'),
    ('hoja-esquirlada-de-lilinum', 'mortifera', false, 0, 'Mortífera'),
    ('hoja-esquirlada-de-lilinum', 'peligrosa', false, 1, 'Peligrosa'),
    ('hoja-esquirlada-de-lilinum', 'peligrosa', true, 0, 'pierde el rasgo Peligrosa'),
    ('malla', 'voluminosa', false, 0, 'Voluminosa [3]'),
    ('malla', 'voluminosa', true, 0, 'pierde el rasgo Voluminosa'),
    ('hoja-esquirlada', 'mortifera', false, 0, 'Mortífera'),
    ('hoja-esquirlada', 'peligrosa', false, 1, 'Peligrosa'),
    ('hoja-esquirlada', 'peligrosa', true, 0, 'pierde el rasgo Peligrosa'),
    ('escudo', 'defensiva', false, 0, 'Defensiva'),
    ('escudo', 'mano-secundaria', true, 0, 'Mano secundaria');

COMMIT;
