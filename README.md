# Library System API

A comprehensive REST API for managing a library system built with Node.js, Express, and MySQL.

## Features

- **Author Management**: Create, read, update, and delete authors
- **Book Management**: Manage book inventory with ISBN tracking
- **Member Management**: Handle library members and their information
- **Borrow/Return System**: Track book borrowing and returns
- **RESTful API**: Well-structured endpoints following REST conventions
- **Database Integration**: MySQL database with Sequelize ORM
- **Error Handling**: Comprehensive error handling and logging
- **Postman Collection**: Ready-to-use API testing collection

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **ORM**: Sequelize
- **Environment**: dotenv for configuration
- **Testing**: Postman collection included

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd library-system-api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory with the following variables:
   ```
   DB_HOST=localhost
   DB_USER=your_mysql_username
   DB_PASSWORD=your_mysql_password
   DB_NAME=library_system
   PORT=3000
   ```

4. Create the MySQL database:
   ```sql
   CREATE DATABASE library_system;
   ```

5. Start the server:
   ```bash
   npm start
   ```

The server will start on port 3000 (or the port specified in your `.env` file).

## API Endpoints

### Authors
- `GET /api/authors` - Get all authors
- `GET /api/authors/:id` - Get author by ID
- `POST /api/authors` - Create new author
- `PUT /api/authors/:id` - Update author
- `DELETE /api/authors/:id` - Delete author

### Books
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get book by ID
- `GET /api/books/:id/borrowers` - Get members who borrowed the book
- `POST /api/books` - Create new book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book

### Members
- `GET /api/members` - Get all members
- `GET /api/members/:id` - Get member by ID
- `GET /api/members/:id/books` - Get books borrowed by member
- `POST /api/members` - Create new member
- `PUT /api/members/:id` - Update member
- `DELETE /api/members/:id` - Delete member

## Data Models

### Author
```json
{
  "id": 1,
  "name": "J.K. Rowling",
  "country": "United Kingdom",
  "birthYear": 1965
}
```

### Book
```json
{
  "id": 1,
  "title": "Harry Potter and the Philosopher's Stone",
  "isbn": "9780747532699",
  "publishedYear": 1997,
  "quantity": 5,
  "authorId": 1
}
```

### Member
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john.doe@example.com",
  "phone": "+1234567890",
  "membershipDate": "2023-01-15"
}
```

### Borrow
```json
{
  "id": 1,
  "bookId": 1,
  "memberId": 1,
  "borrowDate": "2023-06-01",
  "returnDate": null,
  "dueDate": "2023-06-15"
}
```

## Testing with Postman

A Postman collection is included in the `docs/` folder for easy API testing:

1. Import `docs/postman_collection_library.json` into Postman
2. Update the base URL to match your server (default: `http://localhost:3000`)
3. Start testing the endpoints

## Project Structure

```
library-system-api/
├── config/
│   └── database.js          # Database configuration
├── controllers/
│   ├── authorController.js  # Author CRUD operations
│   ├── bookController.js    # Book CRUD operations
│   └── memberController.js  # Member CRUD operations
├── docs/
│   └── postman_collection_library.json  # Postman collection
├── middleware/
│   ├── errorHandler.js      # Global error handling
│   └── logger.js            # Request logging
├── models/
│   ├── Author.js            # Author model
│   ├── Book.js              # Book model
│   ├── Borrow.js            # Borrow relationship model
│   ├── Member.js            # Member model
│   └── index.js             # Model associations
├── routes/
│   ├── authors.js           # Author routes
│   ├── books.js             # Book routes
│   └── members.js           # Member routes
├── .env                     # Environment variables
├── index.js                 # Main application file
├── package.json             # Dependencies and scripts
└── README.md                # Project documentation
```

## Error Handling

The API includes comprehensive error handling:
- 400 Bad Request: Invalid input data
- 404 Not Found: Resource not found
- 500 Internal Server Error: Server errors

Error responses follow this format:
```json
{
  "error": "Error message description"
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
