// Library Management System - MongoDB Aggregation Queries
// Run these queries in MongoDB shell (mongosh) after inserting the data

// Switch to library database
// use libraryDB

// =====================================================
// Task 1: List of books borrowed by each borrower
// =====================================================
print("=== Task 1: List of books borrowed by each borrower ===")

db.loans.aggregate([
  {
    $lookup: {
      from: "borrowers",
      localField: "borrowerId",
      foreignField: "_id",
      as: "borrowerInfo"
    }
  },
  {
    $unwind: "$borrowerInfo"
  },
  {
    $lookup: {
      from: "books",
      localField: "bookId",
      foreignField: "_id",
      as: "bookInfo"
    }
  },
  {
    $unwind: "$bookInfo"
  },
  {
    $group: {
      _id: "$borrowerId",
      borrowerName: { $first: "$borrowerInfo.name" },
      borrowedBooks: {
        $push: {
          bookTitle: "$bookInfo.title",
          author: "$bookInfo.author",
          loanDate: "$loanDate",
          status: "$status"
        }
      }
    }
  },
  {
    $project: {
      _id: 1,
      borrowerName: 1,
      borrowedBooks: 1
    }
  },
  {
    $sort: { borrowerName: 1 }
  }
])

// =====================================================
// Task 2: Top 3 most borrowed books
// =====================================================
print("\n=== Task 2: Top 3 most borrowed books ===")

db.loans.aggregate([
  {
    $group: {
      _id: "$bookId",
      borrowCount: { $sum: 1 }
    }
  },
  {
    $lookup: {
      from: "books",
      localField: "_id",
      foreignField: "_id",
      as: "bookInfo"
    }
  },
  {
    $unwind: "$bookInfo"
  },
  {
    $project: {
      _id: 1,
      title: "$bookInfo.title",
      author: "$bookInfo.author",
      borrowCount: 1
    }
  },
  {
    $sort: { borrowCount: -1 }
  },
  {
    $limit: 3
  }
])

// =====================================================
// Task 3: Borrower's loan history with book details (borrowerId = User1)
// =====================================================
print("\n=== Task 3: Borrower's loan history with book details (User1) ===")

db.loans.aggregate([
  {
    $match: { borrowerId: "User1" }
  },
  {
    $lookup: {
      from: "books",
      localField: "bookId",
      foreignField: "_id",
      as: "bookInfo"
    }
  },
  {
    $unwind: "$bookInfo"
  },
  {
    $lookup: {
      from: "borrowers",
      localField: "borrowerId",
      foreignField: "_id",
      as: "borrowerInfo"
    }
  },
  {
    $unwind: "$borrowerInfo"
  },
  {
    $project: {
      _id: 1,
      borrowerName: "$borrowerInfo.name",
      bookTitle: "$bookInfo.title",
      author: "$bookInfo.author",
      genre: "$bookInfo.genre",
      loanDate: 1,
      returnDate: 1,
      status: 1
    }
  },
  {
    $sort: { loanDate: -1 }
  }
])

// =====================================================
// Task 4: Borrowers who have borrowed more than 2 books
// =====================================================
print("\n=== Task 4: Borrowers who have borrowed more than 2 books ===")

db.loans.aggregate([
  {
    $group: {
      _id: "$borrowerId",
      borrowCount: { $sum: 1 }
    }
  },
  {
    $match: { borrowCount: { $gt: 2 } }
  },
  {
    $lookup: {
      from: "borrowers",
      localField: "_id",
      foreignField: "_id",
      as: "borrowerInfo"
    }
  },
  {
    $unwind: "$borrowerInfo"
  },
  {
    $project: {
      _id: 1,
      borrowerName: "$borrowerInfo.name",
      email: "$borrowerInfo.email",
      borrowCount: 1
    }
  },
  {
    $sort: { borrowCount: -1 }
  }
])

// =====================================================
// Task 5: Full report of all loans (with borrower name and book title)
// =====================================================
print("\n=== Task 5: Full report of all loans ===")

db.loans.aggregate([
  {
    $lookup: {
      from: "borrowers",
      localField: "borrowerId",
      foreignField: "_id",
      as: "borrowerInfo"
    }
  },
  {
    $unwind: "$borrowerInfo"
  },
  {
    $lookup: {
      from: "books",
      localField: "bookId",
      foreignField: "_id",
      as: "bookInfo"
    }
  },
  {
    $unwind: "$bookInfo"
  },
  {
    $project: {
      _id: 1,
      borrowerName: "$borrowerInfo.name",
      borrowerEmail: "$borrowerInfo.email",
      bookTitle: "$bookInfo.title",
      author: "$bookInfo.author",
      genre: "$bookInfo.genre",
      loanDate: 1,
      returnDate: 1,
      status: 1
    }
  },
  {
    $sort: { loanDate: -1 }
  }
])

// =====================================================
// Task 6: Genre-wise count of borrowed books
// =====================================================
print("\n=== Task 6: Genre-wise count of borrowed books ===")

db.loans.aggregate([
  {
    $lookup: {
      from: "books",
      localField: "bookId",
      foreignField: "_id",
      as: "bookInfo"
    }
  },
  {
    $unwind: "$bookInfo"
  },
  {
    $group: {
      _id: "$bookInfo.genre",
      borrowCount: { $sum: 1 },
      uniqueBooks: { $addToSet: "$bookInfo.title" }
    }
  },
  {
    $project: {
      _id: 1,
      genre: "$_id",
      borrowCount: 1,
      uniqueBooksCount: { $size: "$uniqueBooks" },
      books: "$uniqueBooks"
    }
  },
  {
    $sort: { borrowCount: -1 }
  }
])

// =====================================================
// Task 7: Current borrowed books (status = "Borrowed") with borrower and book title
// =====================================================
print("\n=== Task 7: Current borrowed books ===")

db.loans.aggregate([
  {
    $match: { status: "Borrowed" }
  },
  {
    $lookup: {
      from: "borrowers",
      localField: "borrowerId",
      foreignField: "_id",
      as: "borrowerInfo"
    }
  },
  {
    $unwind: "$borrowerInfo"
  },
  {
    $lookup: {
      from: "books",
      localField: "bookId",
      foreignField: "_id",
      as: "bookInfo"
    }
  },
  {
    $unwind: "$bookInfo"
  },
  {
    $project: {
      _id: 1,
      borrowerName: "$borrowerInfo.name",
      borrowerEmail: "$borrowerInfo.email",
      bookTitle: "$bookInfo.title",
      author: "$bookInfo.author",
      genre: "$bookInfo.genre",
      loanDate: 1,
      daysBorrowed: {
        $dateDiff: {
          startDate: "$loanDate",
          endDate: new Date(),
          unit: "day"
        }
      }
    }
  },
  {
    $sort: { loanDate: 1 }
  }
])

// =====================================================
// Task 8: Number of returned books per borrower
// =====================================================
print("\n=== Task 8: Number of returned books per borrower ===")

db.loans.aggregate([
  {
    $match: { status: "Returned" }
  },
  {
    $group: {
      _id: "$borrowerId",
      returnedBooksCount: { $sum: 1 }
    }
  },
  {
    $lookup: {
      from: "borrowers",
      localField: "_id",
      foreignField: "_id",
      as: "borrowerInfo"
    }
  },
  {
    $unwind: "$borrowerInfo"
  },
  {
    $project: {
      _id: 1,
      borrowerName: "$borrowerInfo.name",
      email: "$borrowerInfo.email",
      returnedBooksCount: 1
    }
  },
  {
    $sort: { returnedBooksCount: -1 }
  }
])

// =====================================================
// Task 9: Borrowers who borrowed multiple genres
// =====================================================
print("\n=== Task 9: Borrowers who borrowed multiple genres ===")

db.loans.aggregate([
  {
    $lookup: {
      from: "books",
      localField: "bookId",
      foreignField: "_id",
      as: "bookInfo"
    }
  },
  {
    $unwind: "$bookInfo"
  },
  {
    $group: {
      _id: "$borrowerId",
      genres: { $addToSet: "$bookInfo.genre" }
    }
  },
  {
    $match: {
      $expr: { $gt: [{ $size: "$genres" }, 1] }
    }
  },
  {
    $lookup: {
      from: "borrowers",
      localField: "_id",
      foreignField: "_id",
      as: "borrowerInfo"
    }
  },
  {
    $unwind: "$borrowerInfo"
  },
  {
    $project: {
      _id: 1,
      borrowerName: "$borrowerInfo.name",
      email: "$borrowerInfo.email",
      genres: 1,
      genreCount: { $size: "$genres" }
    }
  },
  {
    $sort: { genreCount: -1 }
  }
])

// =====================================================
// Task 10: List borrowers with total borrow count and names
// =====================================================
print("\n=== Task 10: List borrowers with total borrow count and names ===")

db.borrowers.aggregate([
  {
    $lookup: {
      from: "loans",
      localField: "_id",
      foreignField: "borrowerId",
      as: "loans"
    }
  },
  {
    $project: {
      _id: 1,
      name: 1,
      email: 1,
      membershipDate: 1,
      totalBorrowCount: { $size: "$loans" },
      currentBorrowedCount: {
        $size: {
          $filter: {
            input: "$loans",
            cond: { $eq: ["$$this.status", "Borrowed"] }
          }
        }
      },
      returnedBooksCount: {
        $size: {
          $filter: {
            input: "$loans",
            cond: { $eq: ["$$this.status", "Returned"] }
          }
        }
      }
    }
  },
  {
    $sort: { totalBorrowCount: -1 }
  }
])

print("\n✅ All aggregation queries completed!")