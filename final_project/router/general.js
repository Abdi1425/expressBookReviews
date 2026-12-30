const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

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

// Task 5: Get book details based on author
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

// Task 6: Get all books based on title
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

// Task 3: Get book review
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

module.exports.general = public_users;