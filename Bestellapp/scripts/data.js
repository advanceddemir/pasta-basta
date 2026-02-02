const menu = [
  {
    category: "Pasta",
    categoryImg: "./assets/img/pasta.png",
    items: [
      {
        id: 0,
        name: "Spaghetti Carbonara",
        description: "Mit Speck, Ei und Grana Padano",
        price: 12.5,
      },
      {
        id: 1,
        name: "Lasagne Al Forno",
        description: "Hausgemacht mit Rinderhackfleisch",
        price: 13.9,
      },
      {
        id: 2,
        name: "Penne all'Arrabbiata",
        description: "Mit scharfer Tomatensauce und Knoblauch",
        price: 11.5,
      },
    ],
  },
  {
    category: "Pizza",
    categoryImg: "./assets/img/pizza.png",
    items: [
      {
        id: 3,
        name: "Pizza Margherita",
        description: "Tomatensauce und Mozzarella",
        price: 9.5,
      },
      {
        id: 4,
        name: "Pizza Diavola",
        description: "Mit scharfer Salami und Peperoni",
        price: 11.5,
      },
      {
        id: 5,
        name: "Pizza Funghi",
        description: "Mit frischen Champignons und Kräutern",
        price: 10.5,
      },
    ],
  },
  {
    category: "Salate",
    categoryImg: "./assets/img/salat.png",
    items: [
      {
        id: 6,
        name: "Insalata Mista",
        description: "Gemischter Salat der Saison",
        price: 7.5,
      },
      {
        id: 7,
        name: "Caesar Salad",
        description: "Römersalat mit Dressing und Croutons",
        price: 10.9,
      },
      {
        id: 8,
        name: "Insalata Caprese",
        description: "Tomaten mit Mozzarella und frischem Basilikum",
        price: 9.9,
      },
    ],
  },
];

let basket = [];
const DELIVERY_FEE = 2.5;
