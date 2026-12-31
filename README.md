# Book Review Application (Express + JWT)

A server-side online book review application built with **Node.js** and **Express**, secured with **session-based authentication** and **JWT (JSON Web Tokens)**. It exposes a REST API for browsing books, registering users, logging in, and adding/modifying/deleting book reviews.

This project is forked from
[`ibm-developer-skills-network/expressBookReviews`](https://github.com/ibm-developer-skills-network/expressBookReviews).

---

## Features

- List all books in the shop
- Retrieve book details by **ISBN**, **author**, or **title**
- Retrieve reviews for a book by ISBN
- Register a new user
- Log in with a registered user (returns a JWT and stores it in the session)
- Add or modify a book review (authenticated)
- Delete a book review (authenticated)
- Async/Await + Axios helper implementations of the read operations (Tasks 10–13)

---

## Tech Stack

- **Express.js** — HTTP server and routing
- **express-session** — session management for storing the access token
- **jsonwebtoken** — JWT signing and verification
- **axios** — Promise/async-await HTTP client used in Tasks 10–13
- **nodemon** (dev) — auto-restart during development

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/Abdi1425/expressBookReviews.git
cd expressBookReviews/final_project