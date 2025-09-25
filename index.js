const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());
let books = [];
app.get('/', (req, res) => {
  res.send('Welcome to the Book API!');
});
app.get('/books', (req, res) => {
  res.json(books);
});
app.post('/books', (req, res) => {
  const book = req.body;
  if (!book.title || !book.author || !book.price) {
    return res.status(400).json({ error: 'Please provide title, author, and price' });
  }

  books.push(book);
  res.status(201).json(book);
});
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
