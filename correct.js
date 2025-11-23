
// Dice NaN
app.get('/roll/:number', (req, res) => {
    const number = req.params.number;
    if (isNaN(number) === true ) {
        res.send(`<h1>${number} is not a number </h1>`);
    } else {
        const roll = Math.floor(Math.random() * (Number(number) + 1));
        res.send(`<h1>You rolled a ${roll}<h1>`);
    }
})

// FILTERING 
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

