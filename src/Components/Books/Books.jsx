import Book from "../Book/Book";

const Books = ({ booksData }) => {
  return (
    <div className="mt-14 flex flex-col items-center">
      <h1 className="text-[#131313] font-bold text-[40px]">Books</h1>
      {/* Show Books Cards  */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {booksData.map((book) => (
          <Book key={book.bookId} bookData={book}></Book>
        ))}
      </div>
    </div>
  );
};

export default Books;
