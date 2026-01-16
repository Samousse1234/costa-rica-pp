const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.render('index'); 
});

app.get('/itineraire1', (req, res) => {
  res.render('itineraire1'); 
});

app.get('/itineraire2', (req, res) => {
  res.render('itineraire2'); 
});

const quizRoute = require('./routes/quiz');
const itinerairesRoute = require('./routes/itinéraires');

app.use('/quiz', quizRoute);
app.use('/itineraires', itinerairesRoute);


app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});
