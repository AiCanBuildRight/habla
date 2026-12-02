// Habla course: Spanish for English speakers.
// Each lesson: words (es -> en) and sentences (es -> en, with optional extra accepted English answers in `alt`).
// Every Spanish line here must be fact-checked before the video ships.
const COURSE = [
  {
    title: "Saludos", subtitle: "Greetings", color: "#FF7A1A",
    lessons: [
      {
        words: [["hola", "hello"], ["adiós", "goodbye"], ["gracias", "thank you"], ["por favor", "please"], ["sí", "yes"]],
        sentences: [
          { es: "Hola, buenos días.", en: "Hello, good morning." },
          { es: "Sí, gracias.", en: "Yes, thank you.", alt: ["Yes, thanks."] },
          { es: "Adiós, amigo.", en: "Goodbye, friend.", alt: ["Bye, friend."] },
        ],
      },
      {
        words: [["bien", "well"], ["mal", "bad"], ["muy", "very"], ["amigo", "friend"], ["buenas noches", "good night"]],
        sentences: [
          { es: "¿Cómo estás?", en: "How are you?" },
          { es: "Estoy muy bien.", en: "I am very well.", alt: ["I'm very well.", "I am very good.", "I'm very good."] },
          { es: "Muy bien, gracias.", en: "Very well, thank you.", alt: ["Very well, thanks.", "Very good, thank you."] },
        ],
      },
      {
        words: [["yo", "I"], ["tú", "you"], ["me llamo", "my name is"], ["mucho gusto", "nice to meet you"], ["soy", "I am"]],
        sentences: [
          { es: "Me llamo Ana.", en: "My name is Ana.", alt: ["I am called Ana."] },
          { es: "Mucho gusto.", en: "Nice to meet you.", alt: ["Pleased to meet you."] },
          { es: "Yo soy Pablo.", en: "I am Pablo.", alt: ["I'm Pablo."] },
        ],
      },
    ],
  },
  {
    title: "Comida", subtitle: "Food", color: "#E9479A",
    lessons: [
      {
        words: [["el pan", "the bread"], ["el agua", "the water"], ["la leche", "the milk"], ["la manzana", "the apple"], ["el café", "the coffee"]],
        sentences: [
          { es: "Yo como pan.", en: "I eat bread.", alt: ["I am eating bread.", "I'm eating bread."] },
          { es: "Tú bebes agua.", en: "You drink water.", alt: ["You are drinking water.", "You're drinking water."] },
          { es: "Ella bebe leche.", en: "She drinks milk.", alt: ["She is drinking milk.", "She's drinking milk."] },
        ],
      },
      {
        words: [["quiero", "I want"], ["comer", "to eat"], ["beber", "to drink"], ["el queso", "the cheese"], ["bueno", "good"]],
        sentences: [
          { es: "Quiero una manzana.", en: "I want an apple." },
          { es: "Quiero café, por favor.", en: "I want coffee, please.", alt: ["I want a coffee, please."] },
          { es: "El queso es bueno.", en: "The cheese is good." },
        ],
      },
      {
        words: [["la sopa", "the soup"], ["delicioso", "delicious"], ["la cuenta", "the check"], ["me gusta", "I like"], ["el restaurante", "the restaurant"]],
        sentences: [
          { es: "La sopa está deliciosa.", en: "The soup is delicious." },
          { es: "La cuenta, por favor.", en: "The check, please.", alt: ["The bill, please."] },
          { es: "Me gusta el café.", en: "I like coffee.", alt: ["I like the coffee."] },
        ],
      },
    ],
  },
  {
    title: "Familia", subtitle: "Family", color: "#6C4DF6",
    lessons: [
      {
        words: [["la madre", "the mother"], ["el padre", "the father"], ["el hermano", "the brother"], ["la hermana", "the sister"], ["la familia", "the family"]],
        sentences: [
          { es: "Mi madre es alta.", en: "My mother is tall.", alt: ["My mom is tall.", "My mum is tall."] },
          { es: "Tengo un hermano.", en: "I have a brother." },
          { es: "Mi familia es grande.", en: "My family is big.", alt: ["My family is large."] },
        ],
      },
      {
        words: [["el perro", "the dog"], ["el gato", "the cat"], ["la casa", "the house"], ["pequeño", "small"], ["grande", "big"]],
        sentences: [
          { es: "El perro es pequeño.", en: "The dog is small.", alt: ["The dog is little."] },
          { es: "Tengo un gato.", en: "I have a cat." },
          { es: "La casa es grande.", en: "The house is big.", alt: ["The house is large."] },
        ],
      },
      {
        words: [["el abuelo", "the grandfather"], ["la abuela", "the grandmother"], ["el hijo", "the son"], ["la hija", "the daughter"], ["mi", "my"]],
        sentences: [
          { es: "Mi abuela tiene ochenta años.", en: "My grandmother is eighty years old.", alt: ["My grandma is eighty years old.", "My grandmother is eighty."] },
          { es: "Ellos son mis hijos.", en: "They are my children.", alt: ["They're my children.", "They are my sons.", "They are my kids."] },
          { es: "Mi hermana se llama Lucía.", en: "My sister is called Lucía.", alt: ["My sister's name is Lucía."] },
        ],
      },
    ],
  },
  {
    title: "Viajes", subtitle: "Travel", color: "#0EA5A4",
    lessons: [
      {
        words: [["el tren", "the train"], ["el hotel", "the hotel"], ["la playa", "the beach"], ["el aeropuerto", "the airport"], ["tarde", "late"]],
        sentences: [
          { es: "¿Dónde está el hotel?", en: "Where is the hotel?" },
          { es: "El tren llega tarde.", en: "The train arrives late.", alt: ["The train is arriving late.", "The train is late."] },
          { es: "Vamos a la playa.", en: "We are going to the beach.", alt: ["We're going to the beach.", "Let's go to the beach."] },
        ],
      },
      {
        words: [["el billete", "the ticket"], ["el pasaporte", "the passport"], ["la maleta", "the suitcase"], ["el avión", "the plane"], ["la estación", "the station"]],
        sentences: [
          { es: "Necesito un billete.", en: "I need a ticket." },
          { es: "Mi maleta es azul.", en: "My suitcase is blue." },
          { es: "El avión sale a las tres.", en: "The plane leaves at three.", alt: ["The plane departs at three.", "The plane leaves at three o'clock."] },
        ],
      },
      {
        words: [["izquierda", "left"], ["derecha", "right"], ["cerca", "near"], ["lejos", "far"], ["el baño", "the bathroom"]],
        sentences: [
          { es: "¿Dónde está el baño?", en: "Where is the bathroom?", alt: ["Where is the restroom?", "Where is the toilet?"] },
          { es: "La estación está cerca.", en: "The station is near.", alt: ["The station is close.", "The station is nearby."] },
          { es: "El hotel está a la derecha.", en: "The hotel is on the right." },
        ],
      },
    ],
  },
  {
    title: "Números", subtitle: "Numbers and time", color: "#D97706",
    lessons: [
      {
        words: [["uno", "one"], ["dos", "two"], ["tres", "three"], ["cuatro", "four"], ["cinco", "five"]],
        sentences: [
          { es: "Tengo dos gatos.", en: "I have two cats." },
          { es: "Quiero tres manzanas.", en: "I want three apples." },
          { es: "Son cinco euros.", en: "It is five euros.", alt: ["It's five euros.", "That is five euros.", "That's five euros."] },
        ],
      },
      {
        words: [["seis", "six"], ["siete", "seven"], ["ocho", "eight"], ["nueve", "nine"], ["diez", "ten"]],
        sentences: [
          { es: "Mi hermano tiene diez años.", en: "My brother is ten years old.", alt: ["My brother is ten."] },
          { es: "Hay ocho libros.", en: "There are eight books." },
          { es: "Son las siete.", en: "It is seven o'clock.", alt: ["It's seven o'clock.", "It is seven.", "It's seven."] },
        ],
      },
      {
        words: [["hoy", "today"], ["mañana", "tomorrow"], ["ayer", "yesterday"], ["el lunes", "Monday"], ["la semana", "the week"]],
        sentences: [
          { es: "Hoy es lunes.", en: "Today is Monday." },
          { es: "Mañana vamos a la playa.", en: "Tomorrow we are going to the beach.", alt: ["Tomorrow we're going to the beach.", "We are going to the beach tomorrow.", "We're going to the beach tomorrow."] },
          { es: "¿Qué hora es?", en: "What time is it?" },
        ],
      },
    ],
  },
  {
    title: "La ciudad", subtitle: "The city", color: "#2563EB",
    lessons: [
      {
        words: [["la calle", "the street"], ["el parque", "the park"], ["el museo", "the museum"], ["la tienda", "the store"], ["el banco", "the bank"]],
        sentences: [
          { es: "El museo está cerrado.", en: "The museum is closed." },
          { es: "Vamos al parque.", en: "We are going to the park.", alt: ["We're going to the park.", "Let's go to the park."] },
          { es: "La tienda está en esta calle.", en: "The store is on this street.", alt: ["The shop is on this street."] },
        ],
      },
      {
        words: [["el autobús", "the bus"], ["el taxi", "the taxi"], ["caminar", "to walk"], ["rápido", "fast"], ["despacio", "slowly"]],
        sentences: [
          { es: "Tomo el autobús.", en: "I take the bus." },
          { es: "Prefiero caminar.", en: "I prefer to walk.", alt: ["I prefer walking."] },
          { es: "El taxi es rápido.", en: "The taxi is fast." },
        ],
      },
      {
        words: [["¿cuánto cuesta?", "how much does it cost?"], ["barato", "cheap"], ["caro", "expensive"], ["abierto", "open"], ["cerrado", "closed"]],
        sentences: [
          { es: "¿Cuánto cuesta el café?", en: "How much does the coffee cost?", alt: ["How much is the coffee?"] },
          { es: "El hotel es muy caro.", en: "The hotel is very expensive." },
          { es: "El banco está abierto.", en: "The bank is open." },
        ],
      },
    ],
  },
  {
    title: "Ropa y compras", subtitle: "Clothes and shopping", color: "#DC2626",
    lessons: [
      {
        words: [["la camisa", "the shirt"], ["los zapatos", "the shoes"], ["el vestido", "the dress"], ["el sombrero", "the hat"], ["la chaqueta", "the jacket"]],
        sentences: [
          { es: "Me gusta tu camisa.", en: "I like your shirt." },
          { es: "Los zapatos son nuevos.", en: "The shoes are new." },
          { es: "Ella lleva un vestido rojo.", en: "She is wearing a red dress.", alt: ["She's wearing a red dress.", "She wears a red dress."] },
        ],
      },
      {
        words: [["rojo", "red"], ["azul", "blue"], ["verde", "green"], ["negro", "black"], ["blanco", "white"]],
        sentences: [
          { es: "El coche es negro.", en: "The car is black." },
          { es: "Quiero la chaqueta azul.", en: "I want the blue jacket." },
          { es: "Mi perro es blanco.", en: "My dog is white." },
        ],
      },
      {
        words: [["comprar", "to buy"], ["pagar", "to pay"], ["la tarjeta", "the card"], ["el dinero", "the money"], ["el precio", "the price"]],
        sentences: [
          { es: "¿Puedo pagar con tarjeta?", en: "Can I pay by card?", alt: ["Can I pay with a card?", "Can I pay with card?"] },
          { es: "No tengo dinero.", en: "I do not have money.", alt: ["I don't have money.", "I have no money.", "I don't have any money."] },
          { es: "Voy a comprar pan.", en: "I am going to buy bread.", alt: ["I'm going to buy bread."] },
        ],
      },
    ],
  },
  {
    title: "Mi día", subtitle: "My day", color: "#4F46E5",
    lessons: [
      {
        words: [["la mañana", "the morning"], ["la noche", "the night"], ["desayunar", "to have breakfast"], ["trabajar", "to work"], ["dormir", "to sleep"]],
        sentences: [
          { es: "Trabajo por la mañana.", en: "I work in the morning." },
          { es: "Duermo ocho horas.", en: "I sleep eight hours.", alt: ["I sleep for eight hours."] },
          { es: "Desayuno a las siete.", en: "I have breakfast at seven.", alt: ["I eat breakfast at seven."] },
        ],
      },
      {
        words: [["leer", "to read"], ["escribir", "to write"], ["el libro", "the book"], ["la escuela", "the school"], ["estudiar", "to study"]],
        sentences: [
          { es: "Leo un libro.", en: "I read a book.", alt: ["I am reading a book.", "I'm reading a book."] },
          { es: "Estudio español.", en: "I study Spanish.", alt: ["I am studying Spanish.", "I'm studying Spanish."] },
          { es: "Los niños van a la escuela.", en: "The children go to school.", alt: ["The children are going to school.", "The kids go to school."] },
        ],
      },
      {
        words: [["feliz", "happy"], ["triste", "sad"], ["cansado", "tired"], ["tengo hambre", "I am hungry"], ["tengo sed", "I am thirsty"]],
        sentences: [
          { es: "Estoy cansado.", en: "I am tired.", alt: ["I'm tired."] },
          { es: "Tengo hambre.", en: "I am hungry.", alt: ["I'm hungry."] },
          { es: "Ella está muy feliz.", en: "She is very happy.", alt: ["She's very happy."] },
        ],
      },
      {
        words: [["el fin de semana", "the weekend"], ["la música", "the music"], ["bailar", "to dance"], ["cocinar", "to cook"], ["jugar", "to play"]],
        sentences: [
          { es: "Me gusta bailar.", en: "I like to dance.", alt: ["I like dancing."] },
          { es: "Cocino los domingos.", en: "I cook on Sundays." },
          { es: "Jugamos al fútbol el fin de semana.", en: "We play soccer on the weekend.", alt: ["We play football on the weekend.", "We play soccer at the weekend.", "We play football at the weekend.", "We play soccer on weekends."] },
        ],
      },
    ],
  },
];
