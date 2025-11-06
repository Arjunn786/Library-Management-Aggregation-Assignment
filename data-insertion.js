// Library Management System - Data Insertion
// Run these commands in MongoDB shell (mongosh)

// Switch to library database
// use libraryDB   // Uncomment and run this line only in the MongoDB shell, not in JavaScript

// Insert books collection data
db.books.insertMany([
  {
    "_id": "Book1",
    "title": "The Alchemist",
    "author": "Paulo Coelho",
    "genre": "Fiction",
    
    "publishedYear": 1988
  },
  {
    "_id": "Book2",
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "genre": "Programming",
    "publishedYear": 2008
  },
  {
    "_id": "Book3",
    "title": "1984",
    "author": "George Orwell",
    "genre": "Dystopian",
    "publishedYear": 1949
  },
  {
    "_id": "Book4",
    "title": "Atomic Habits",
    "author": "James Clear",
    "genre": "Self-help",
    "publishedYear": 2018
  },
  {
    "_id": "Book5",
    "title": "The Pragmatic Programmer",
    "author": "Andy Hunt",
    "genre": "Programming",
    "publishedYear": 1999
  }
])

// Insert borrowers collection data
db.borrowers.insertMany([
  { "_id": "User1", "name": "Alice", "email": "alice@example.com", "membershipDate": ISODate("2023-01-15") },
  { "_id": "User2", "name": "Bob", "email": "bob@example.com", "membershipDate": ISODate("2023-02-10") },
  { "_id": "User3", "name": "Charlie", "email": "charlie@example.com", "membershipDate": ISODate("2023-03-05") },
  { "_id": "User4", "name": "David", "email": "david@example.com", "membershipDate": ISODate("2023-04-12") }
])

// Insert loans collection data
db.loans.insertMany([
  { "_id": "Loan1", "bookId": "Book1", "borrowerId": "User1", "loanDate": ISODate("2023-05-01"), "returnDate": ISODate("2023-05-15"), "status": "Returned" },
  { "_id": "Loan2", "bookId": "Book2", "borrowerId": "User1", "loanDate": ISODate("2023-05-20"), "returnDate": null, "status": "Borrowed" },
  { "_id": "Loan3", "bookId": "Book3", "borrowerId": "User2", "loanDate": ISODate("2023-04-10"), "returnDate": ISODate("2023-04-25"), "status": "Returned" },
  { "_id": "Loan4", "bookId": "Book2", "borrowerId": "User3", "loanDate": ISODate("2023-05-05"), "returnDate": null, "status": "Borrowed" },
  { "_id": "Loan5", "bookId": "Book4", "borrowerId": "User1", "loanDate": ISODate("2023-03-01"), "returnDate": ISODate("2023-03-10"), "status": "Returned" },
  { "_id": "Loan6", "bookId": "Book1", "borrowerId": "User4", "loanDate": ISODate("2023-05-01"), "returnDate": ISODate("2023-05-15"), "status": "Returned" },
  { "_id": "Loan7", "bookId": "Book5", "borrowerId": "User3", "loanDate": ISODate("2023-06-01"), "returnDate": null, "status": "Borrowed" },
  { "_id": "Loan8", "bookId": "Book2", "borrowerId": "User1", "loanDate": ISODate("2023-06-15"), "returnDate": null, "status": "Borrowed" },
  { "_id": "Loan9", "bookId": "Book2", "borrowerId": "User1", "loanDate": ISODate("2023-07-01"), "returnDate": null, "status": "Borrowed" }
])

// Verify data insertion
print("Books count:", db.books.countDocuments())
print("Borrowers count:", db.borrowers.countDocuments())
print("Loans count:", db.loans.countDocuments())

print("✅ Data insertion completed successfully!")