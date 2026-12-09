// Replace with the exact full URL from your browser's address bar
const API_URL = "//matthew-dean-brown.github.io/lifechoices_api/"; 

async function manipulateLibraryData() {
  try {
    // Fetch the JSON data
    const response = await fetch(API_URL);
    const data = await response.json();

    const books = data.books;
    const authors = data.authors;
    const loans = data.loans;

    // 1. TODO: Fetch all books and use filter() to keep only the Fantasy books
    const fantasyBooks = books.filter(
      (book) => book.genre.toLowerCase() === "fantasy"
    );
    console.log("1. Fantasy Books:", fantasyBooks);

    // 2. TODO: Use sort() to order the books by rating, highest first
    const sortedByRating = [...books].sort((a, b) => b.rating - a.rating);
    console.log("2. Books Sorted by Rating (Highest First):", sortedByRating);

    // 3. TODO: Use find() to get the first book published before 1950
    // Updated to use `book.year` to match your JSON
    const pre1950Book = books.find((book) => book.year < 1950);
    console.log("3. First Book Published Before 1950:", pre1950Book);

    // 4. TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
    const totalPages = books.reduce((sum, book) => sum + book.pages, 0);
    const averagePages = Number((totalPages / books.length).toFixed(1));
    console.log("4. Average Number of Pages:", averagePages);

    // 5. TODO: Fetch the authors and add an authorName property to each book using its authorId
    const booksWithAuthorNames = books.map((book) => {
      const author = authors.find((a) => a.id === book.authorId);
      return {
        ...book,
        authorName: author ? author.name : "Unknown Author",
      };
    });
    console.log("5. Books with Author Names:", booksWithAuthorNames);

    // 6. TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote
    const author6 = authors.find((a) => a.id === 6); // Ursula K. Le Guin
    const author6Titles = books
      .filter((book) => book.authorId === author6.id)
      .map((book) => book.title);
    console.log(`6. Titles written by ${author6.name}:`, author6Titles);

    // 7. TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed
    const member1Loans = loans.filter((loan) => loan.memberId === 1);
    console.log(`7. Number of books borrowed by Member 1: ${member1Loans.length}`);

  } catch (error) {
    console.error("Error fetching or manipulating data:", error);
  }
}

manipulateLibraryData();
