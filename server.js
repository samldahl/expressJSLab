//constants
  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

    const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];



// Import Express
const express = require('express')

// Create an Express App
const app = express();


// MIDDLEWARE DEFINED

// MIDDLEWARE FUNCTIONS


// Define routes here
app.get('/', (request, response) => {
    response.send(`<h1>Hello</h1>`);
})
app.get('/greetings/:userName', (request, response) => {
    response.send(`<h1>Hello ${request.params.userName}</h1>`);
})

// Random
// app.get('/roll/:number', (req, res) => {
//     const number = req.params.number;
//     if (isNaN(number)) {
//         res.send(`<h1>this dont count</h1>`);
//     } else {
//         const roll = Math.floor(Math.random() * (number + 1));
//         res.send(`<h1>roll ${roll}</h1>`);
//     }
// })

// I want that one. route
app.get('/collectibles/:index', (req, res) => {
    const index = req.params.index;
    if (isNaN(index)) {
        res.send('This item is not yet in stock. Check back soon!');
    } else if (index < 0) {
        res.send('This item is not yet in stock. Check back soon!');
    } else if (index >= collectibles.length) {
        res.send('This item is not yet in stock. Check back soon!');
    } else {
        const item = collectibles[index];
        res.send(` ${item.name}? costs ${item.price}!`);
    }
})


// Dice NaN
app.get('/roll/:number', (req, res) => {
    const number = req.params.number;
    
    if (isNaN(number) === true ) {
        res.send(`<h1>${number} is not a number </h1>`);
    } else {
        const roll = Math.floor(Math.random() * (Number(number) + 1));
        res.send(`You rolled a ${roll}.`);
    }
})
    
    


// Parameters
app.get('/shoes/', (req, res) => {
    let filteredShoes = shoes;

     // Filter by min-price
    if (req.query['min-price']) {
        const minPrice = Number(req.query['min-price']);
        filteredShoes = filteredShoes.filter(shoe => shoe.price >= minPrice);
    }

     // http://localhost:3000/shoes/?min-price=100

    // max-price
     if (req.query['max-price']) {
        const maxPrice = Number(req.query['max-price']);
        filteredShoes = filteredShoes.filter(shoe => shoe.price <= maxPrice);
    }

    // http://localhost:3000/shoes/?max-price=100

    //type of shoe
     if (req.query['type']) {
        const type = req.query.type;
        filteredShoes = filteredShoes.filter(shoe => shoe.type === type);
    }
    res.json(filteredShoes);
});




// Listen for Requests on port 3000
app.listen(3000, () => {
    console.log(`what up boi`);
})

























// // Import Express
// const express = require('express')
// const morgan = require(`morgan`);

// //Create an Express App
// const app = express();


//MiddleWARE DEFINED
// app.use(morgan('dev'));

//MiddleWARE functions
// app.use((req, res, next) => {
//     console.log(`MiddleWare1`);
//     next();
// })

// // Define routes here
// app.get('/', (request, response) => {
//     response.send('<h1> Homepage!</h1>');
// })

// //Listen for Requests on port 3000
// app.listen(3000, () => {
//     console.log(`what up 3000`);
// })

