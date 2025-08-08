const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// In-memory storage
let callRecords = [];

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Status callback endpoint - captures ALL parameters
app.post('/status-callback', (req, res) => {
  const record = {
    ...req.body,
    received: new Date().toLocaleString()
  };

  callRecords.unshift(record);
  console.log('Received callback with parameters:', Object.keys(req.body));
  res.status(200).send('Callback received');
});

// Dashboard route
app.get('/', (req, res) => {
  res.render('index', { records: callRecords });
});

// Details route
app.get('/details/:id', (req, res) => {
  const record = callRecords.find(r => r.CallSid === req.params.id);
  res.render('details', { record });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});