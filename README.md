# Clean Architecture Authentication API

A simple MERN backend project built to learn Clean Architecture principles.

## Features

* User Registration
* Password Hashing using bcrypt
* User Login
* MongoDB Integration
* Clean Architecture Folder Structure

## Project Structure

```text
src
│
├── application
│   └── usecases
│
├── domain
│   ├── entities
│   └── repositories
│
├── infrastructure
│   ├── database
│   ├── models
│   └── repositories
│
├── interfaces
│   ├── controllers
│   └── routes
│
├── app.js
└── server.js
```

## Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* bcryptjs
* dotenv

## Installation

1. Clone the repository

```bash
git clone <repository-url>
```

2. Install dependencies

```bash
npm install
```

3. Create a `.env` file

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

4. Run the server

```bash
npm run dev
```

## API Endpoints

### Register User

POST `/api/auth/register`

```json
{
  "email": "test@gmail.com",
  "password": "123456"
}
```

### Login User

POST `/api/auth/login`

```json
{
  "email": "test@gmail.com",
  "password": "123456"
}
```

## Learning Goal

This project was created to understand:

* Controllers
* Use Cases
* Repositories
* Dependency Separation
* Clean Architecture in Node.js
