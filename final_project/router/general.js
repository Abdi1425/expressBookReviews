const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

// ============================================================
// Synchronous implementations (Tasks 1-6) — already working
// ============================================================

// Task 4: Register a new user
public_users.post("/register", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  if (!isValid(username)) {
    return res.status(409).json({ message: "User already exists!" });
  }

  users.push({ username, password });
  return res.status(200).json({ message: "User successfully registered. Now you can login" });
});

// Task 1: Get the book list available in the shop
public_users.get('/', function (req, res) {
  return res.status(200).send(JSON.stringify(books, null, 4));
});

// Task 2: Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    return res.status(200).send(JSON.stringify(books[isbn], null, 4));
  }
  return res.status(404).json({ message: "Book not found" });
});

// Task 3: Get book details based on author
public_users.get('/author/:author', function (req, res) {
  const author = req.params.author;
  const matching = {};
  Object.keys(books).forEach(isbn => {
    if (books[isbn].author === author) {
      matching[isbn] = books[isbn];
    }
  });

  if (Object.keys(matching).length > 0) {
    return res.status(200).send(JSON.stringify(matching, null, 4));
  }
  return res.status(404).json({ message: "No books found by this author" });
});

// Task 4: Get all books based on title
public_users.get('/title/:title', function (req, res) {
  const title = req.params.title;
  const matching = {};
  Object.keys(books).forEach(isbn => {
    if (books[isbn].title === title) {
      matching[isbn] = books[isbn];
    }
  });

  if (Object.keys(matching).length > 0) {
    return res.status(200).send(JSON.stringify(matching, null, 4));
  }
  return res.status(404).json({ message: "No books found with this title" });
});

// Task 5: Get book review
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  if (!books[isbn]) {
    return res.status(404).json({ message: "Book not found" });
  }
  const reviews = books[isbn].reviews;
  if (Object.keys(reviews).length === 0) {
    return res.status(200).json({ message: "No reviews found for this book." });
  }
  return res.status(200).send(JSON.stringify(reviews, null, 4));
});

// ============================================================
// Async/Await + Axios implementations (Tasks 10-13)
// ============================================================

const BASE_URL = 'http://localhost:5000';

// Task 10: Get all books using async/await + Axios
async function getAllBooks() {
  try {
    const response = await axios.get(`${BASE_URL}/`);
    return response.data;
  } catch (error) {
    console.error('Error fetching all books:', error.message);
    throw error;
  }
}

// Task 11: Get book by ISBN using async/await + Axios
async function getBookByISBN(isbn) {
  try {
    const response = await axios.get(`${BASE_URL}/isbn/${isbn}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching book ${isbn}:`, error.message);
    throw error;
  }
}

// Task 12: Get books by author using async/await + Axios
async function getBooksByAuthor(author) {
  try {
    const response = await axios.get(`${BASE_URL}/author/${encodeURIComponent(author)}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching books by author ${author}:`, error.message);
    throw error;
  }
}

// Task 13: Get books by title using async/await + Axios
async function getBooksByTitle(title) {
  try {
    const response = await axios.get(`${BASE_URL}/title/${encodeURIComponent(title)}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching books by title ${title}:`, error.message);
    throw error;
  }
}

// Promise-callback versions (alternative to async/await)
function getAllBooksPromise() {
  return axios.get(`${BASE_URL}/`)
    .then(response => response.data)
    .catch(error => { throw error; });
}

function getBookByISBNPromise(isbn) {
  return axios.get(`${BASE_URL}/isbn/${isbn}`)
    .then(response => response.data)
    .catch(error => { throw error; });
}

function getBooksByAuthorPromise(author) {
  return axios.get(`${BASE_URL}/author/${encodeURIComponent(author)}`)
    .then(response => response.data)
    .catch(error => { throw error; });
}

function getBooksByTitlePromise(title) {
  return axios.get(`${BASE_URL}/title/${encodeURIComponent(title)}`)
    .then(response => response.data)
    .catch(error => { throw error; });
}

// Export helpers so they can be tested/used elsewhere
public_users.getAllBooks = getAllBooks;
public_users.getBookByISBN = getBookByISBN;
public_users.getBooksByAuthor = getBooksByAuthor;
public_users.getBooksByTitle = getBooksByTitle;
public_users.getAllBooksPromise = getAllBooksPromise;
public_users.getBookByISBNPromise = getBookByISBNPromise;
public_users.getBooksByAuthorPromise = getBooksByAuthorPromise;
public_users.getBooksByTitlePromise = getBooksByTitlePromise;

module.exports.general = public_users;