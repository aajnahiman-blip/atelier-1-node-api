const { success, error } = require('./functions'); // import functions
const bodyParser = require('body-parser');
const express = require('express');
const app = express();
const morgan = require('morgan');
const config = require('./config');

let CalculRouter = express.Router();

app.use(morgan('dev'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// CORS
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  next();
});

// Route Somme
CalculRouter.post('/somme', (req, res) => {
  let nb1 = req.body.n1;
  let nb2 = req.body.n2;
  let r = somme(nb1, nb2);
  res.json(success("la somme de " + nb1 + " et " + nb2 + " est: " + r));
});

// Route Produit
CalculRouter.post('/produit', (req, res) => {
  let nb1 = req.body.n1;
  let nb2 = req.body.n2;
  let r = produit(nb1, nb2);
  res.json(success("le produit de " + nb1 + " et " + nb2 + " est: " + r));
});

// Fonctions internes
function somme(n1, n2) {
  return Number(n1) + Number(n2);
}

function produit(n1, n2) {
  return Number(n1) * Number(n2);
}

app.use(config.rootAPI + 'calculs', CalculRouter);

// Start server
app.listen(config.port, () => console.log('Started on port ' + config.port));