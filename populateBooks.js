const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
const booksList = [
  { title: "The Alchemist", author: "Paulo Coelho", price: 300 },
  { title: "To Kill a Mockingbird", author: "Harper Lee", price: 250 },
  { title: "1984", author: "George Orwell", price: 200 },
  { title: "Pride and Prejudice", author: "Jane Austen", price: 180 },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 220 },
  { title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", price: 350 },
  { title: "The Hobbit", author: "J.R.R. Tolkien", price: 280 },
  { title: "The Catcher in the Rye", author: "J.D. Salinger", price: 240 },
  { title: "The Da Vinci Code", author: "Dan Brown", price: 300 },
  { title: "The Little Prince", author: "Antoine de Saint-Exupéry", price: 150 }
];

async function addBook(book) {
  try {
    const res = await fetch('http://localhost:3000/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book)
    });
    const data = await res.json();
    console.log('Book added:', data.title);
  } catch (err) {
    console.error('Error adding book:', book.title, err);
  }
}

async function getAllBooks() {
  try {
    const res = await fetch('http://localhost:3000/books');
    const books = await res.json();
    console.log('\nAll Books on Server:\n', books);
  } catch (err) {
    console.error('Error fetching books:', err);
  }
}

async function main() {
  for (const book of booksList) {
    await addBook(book);
  }
  await getAllBooks();
}

main();
