// Datos de ejemplo de LeeCerca (biblioteca comunitaria ficticia).
// Año = año de la primera publicación de la obra.
window.BOOKS = [
  {id:"cien-anos", title:"Cien años de soledad", author:"Gabriel García Márquez", cat:"Novela", lang:"Español", year:1967, copies:3, avail:2, hue:150,
   syn:"La historia de la familia Buendía a lo largo de siete generaciones en el pueblo imaginario de Macondo. Mezcla la vida cotidiana con hechos fantásticos y retrata cómo se repiten los destinos de una familia."},
  {id:"pedro-paramo", title:"Pedro Páramo", author:"Juan Rulfo", cat:"Novela", lang:"Español", year:1955, copies:2, avail:2, hue:30,
   syn:"Juan Preciado viaja a Comala en busca de su padre, Pedro Páramo, y encuentra un pueblo habitado por voces de muertos. Es una novela corta, de lenguaje sencillo y atmósfera inquietante."},
  {id:"voragine", title:"La vorágine", author:"José Eustasio Rivera", cat:"Novela", lang:"Español", year:1924, copies:2, avail:0, hue:10,
   syn:"El poeta Arturo Cova huye con Alicia hacia los Llanos y la selva, donde conoce de cerca la explotación de los caucheros. Es una de las novelas más importantes de la literatura colombiana."},
  {id:"principito", title:"El principito", author:"Antoine de Saint-Exupéry", cat:"Infantil", lang:"Español", year:1943, copies:4, avail:3, hue:200,
   syn:"Un piloto varado en el desierto conoce a un pequeño príncipe que viene de otro planeta. A través de sus viajes, el niño habla de la amistad, el cariño y lo que de verdad importa."},
  {id:"maria", title:"María", author:"Jorge Isaacs", cat:"Novela", lang:"Español", year:1867, copies:2, avail:1, hue:330,
   syn:"Una historia de amor entre Efraín y María en una hacienda del Valle del Cauca, narrada con detalle sobre el paisaje y las costumbres de la región. Es un clásico del romanticismo en América."},
  {id:"rayuela", title:"Rayuela", author:"Julio Cortázar", cat:"Novela", lang:"Español", year:1963, copies:1, avail:0, hue:270,
   syn:"Horacio Oliveira vive entre París y Buenos Aires. La novela puede leerse en el orden habitual o saltando entre capítulos, según un tablero de lectura que propone el propio autor."},
  {id:"cronica", title:"Crónica de una muerte anunciada", author:"Gabriel García Márquez", cat:"Novela", lang:"Español", year:1981, copies:2, avail:2, hue:45,
   syn:"Todo el pueblo sabe que van a matar a Santiago Nasar, pero nadie logra impedirlo. El narrador reconstruye los hechos años después, como si fuera una investigación."},
  {id:"selva", title:"Cuentos de la selva", author:"Horacio Quiroga", cat:"Cuento", lang:"Español", year:1918, copies:2, avail:2, hue:120,
   syn:"Cuentos con animales de la selva misionera, como la tortuga, el yacaré y el flamenco, escritos para niños. Cada historia deja una enseñanza sobre la astucia, la valentía y el respeto por la naturaleza."},
  {id:"matilda", title:"Matilda", author:"Roald Dahl", cat:"Infantil", lang:"Español", year:1988, copies:3, avail:3, hue:340,
   syn:"Matilda es una niña muy inteligente que ama leer, aunque su familia no la valora. Con ayuda de su maestra y de un talento especial, aprende a defenderse de quienes la tratan mal."},
  {id:"cosmos", title:"Cosmos", author:"Carl Sagan", cat:"Ciencia", lang:"Español", year:1980, copies:2, avail:1, hue:225,
   syn:"Un recorrido por la historia del universo y del conocimiento humano, de las estrellas a la vida en la Tierra. Explica ideas de astronomía y de ciencia en un lenguaje cercano para cualquier lector."},
  {id:"veinte-poemas", title:"Veinte poemas de amor y una canción desesperada", author:"Pablo Neruda", cat:"Poesía", lang:"Español", year:1924, copies:2, avail:2, hue:355,
   syn:"El libro de poemas más conocido de Neruda, escrito cuando tenía menos de veinte años. Habla del amor, el deseo y la nostalgia con imágenes del mar, la noche y la naturaleza."},
  {id:"alice", title:"Alice's Adventures in Wonderland", author:"Lewis Carroll", cat:"Infantil", lang:"Inglés", year:1865, copies:1, avail:1, hue:290,
   syn:"A young girl follows a white rabbit down a hole and finds a strange world where the rules of logic do not apply. A classic of children's literature in English."}
];
window.EVENTS = [
  {id:"escritura", day:"05", mon:"DIC", date:"2026-12-05", title:"Taller de escritura creativa", when:"Sábado · 10:00 a. m.", place:"Sala principal", seats:15, type:"Taller", filter:"Talleres",
   info:"Taller práctico para escribir cuentos cortos y poemas a partir de recuerdos del barrio. No se necesita experiencia previa."},
  {id:"novena", day:"12", mon:"DIC", date:"2026-12-12", title:"Novena de aguinaldos con lectura", when:"Sábado · 6:00 p. m.", place:"Patio", seats:50, type:"Comunidad", filter:"Todos",
   info:"Rezo de la novena con villancicos y lectura de cuentos navideños, abierto a toda la familia."},
  {id:"cuentos", day:"19", mon:"DIC", date:"2026-12-19", title:"Taller de cuentos para niños", when:"Sábado · 3:00 p. m.", place:"Sala infantil", seats:20, type:"Infantil", filter:"Infantil",
   info:"Lectura en voz alta y dibujo de personajes para niños de 5 a 10 años. Pueden venir con un adulto."},
  {id:"club", day:"16", mon:"ENE", date:"2027-01-16", title:"Club de lectura juvenil", when:"Sábado · 10:00 a. m.", place:"Sala principal", seats:12, type:"Club de lectura", filter:"Clubes de lectura",
   info:"Conversación sobre un libro del catálogo escogido por el grupo. Se reserva el libro con anticipación."},
  {id:"cine", day:"23", mon:"ENE", date:"2027-01-23", title:"Cine foro del barrio", when:"Sábado · 5:00 p. m.", place:"Patio", seats:40, type:"Comunidad", filter:"Todos",
   info:"Proyección de una película corta seguida de una charla entre vecinos."}
];
