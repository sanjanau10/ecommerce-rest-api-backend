# E-Commerce REST API Backend

This project is a REST API backend for an e-commerce application. It provides the core backend functionality needed for an online shopping platform, including user authentication, product management, shopping cart features, and checkout operations.

The goal of this project was to learn how backend systems work by creating APIs that allow users and applications to communicate with a database.

## Features

- User registration and login authentication
- Secure user data handling
- Product catalog management
- Add, update, and remove products
- Shopping cart functionality
- Checkout and order processing
- RESTful API endpoints
- Database integration

## Tech Stack

- Node.js
- Express.js
- MySQL
- JWT Authentication
- bcrypt
- REST APIs
- Postman
- Git/GitHub

## Project Structure

```
src/
│
├── routes/          # API route definitions
├── controllers/     # Handles API logic
├── models/          # Database operations
├── middleware/      # Authentication and error handling
├── config/          # Database configuration
│
├── server.js        # Main application entry point
└── schema.sql       # Database setup
```
## How to Run

1. Clone the repository

```bash
git clone <repository-url>

2. Install dependencies

```bash
npm install
```

3. Configure database settings in the `.env` file

4. Start the server

```bash
npm run dev
```

5. Test API endpoints using Postman

## What I Learned

Through this project, I learned how to build REST APIs, connect a backend application to a database, implement user authentication, and organize a backend project using different layers.
