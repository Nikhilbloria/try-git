const express = require('express');

const app = express();
const port = process.env.PORT || 3000;
const message = process.env.MESSAGE || 'Hello from Dockerized Express.js!';

app.get('/', (req, res) => {
  res.json({ message });
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
