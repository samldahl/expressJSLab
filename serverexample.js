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

//Route with parameters
// app.get('/about/:name', (request, response) => {
//     response.send(`<h1>Hello ${request.params.name}</h1>`);
// })

// //Listen for Requests on port 3000
// app.listen(3000, () => {
//     console.log(`what up 3000`);
// })

