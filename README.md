# Library Management Aggregation Assignment

## Objective
Use MongoDB Aggregation Framework to derive insights from a library system containing books, borrowers, and loan records.

## Setup Instructions

1. **Install MongoDB** (if not already installed)
2. **Start MongoDB service**
3. **Create database and collections**:
   ```bash
   mongosh
   use libraryDB
   ```
4. **Insert sample data** using the commands in `data-insertion.js`
5. **Run aggregation queries** from `queries.js`

## Collections Structure

### books Collection
- `_id`: Unique book identifier
- `title`: Book title
- `author`: Author name
- `genre`: Book genre
- `publishedYear`: Publication year

### borrowers Collection
- `_id`: Unique user identifier
- `name`: Borrower name
- `email`: Email address
- `membershipDate`: Date when membership started

### loans Collection
- `_id`: Unique loan identifier
- `bookId`: Reference to book
- `borrowerId`: Reference to borrower
- `loanDate`: Date when book was borrowed
- `returnDate`: Date when book was returned (null if still borrowed)
- `status`: "Borrowed" or "Returned"

## Tasks Overview

1. List of books borrowed by each borrower
2. Top 3 most borrowed books
3. Borrower's loan history with book details (borrowerId = User1)
4. Borrowers who have borrowed more than 2 books
5. Full report of all loans (with borrower name and book title)
6. Genre-wise count of borrowed books
7. Current borrowed books (status = "Borrowed") with borrower and book title
8. Number of returned books per borrower
9. Borrowers who borrowed multiple genres
10. List borrowers with total borrow count and names

## Files

- `data-insertion.js`: Commands to insert sample data
- `queries.js`: All aggregation queries with explanations
- `README.md`: This file