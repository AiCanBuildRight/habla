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
    ],
  },
];
