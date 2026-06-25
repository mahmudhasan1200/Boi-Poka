import { useContext } from "react";
import { useParams, useRouteLoaderData } from "react-router";
import { BookContext } from "../Global_Context_Cloud/BookContext";

const BookDetails = () => {
  // Load data from the root loader
  const clickedBookDetails = useRouteLoaderData("root");
  const { bookId } = useParams();

  // Handle the ReadListBoks and WishListBooks
  const { addToWishList, addToReadList } = useContext(BookContext);

  // Showing only the clicked book details
  const bookDetails = clickedBookDetails?.find(
    (book) => book.bookId === Number(bookId),
  );

  if (!bookDetails) {
    return (
      <div className="text-center mt-10 text-red-500 font-bold text-lg">
        Book Details Not Found
      </div>
    );
  }

  const {
    bookName,
    author,
    image,
    review,
    totalPages,
    rating,
    category,
    tags,
    publisher,
    yearOfPublishing,
  } = bookDetails;

  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white rounded-3xl p-8 flex flex-col md:flex-row gap-8 font-sans shadow-sm">
      {/* Left Column: Image Area */}
      <div className="w-full md:w-1/2 bg-gray-50 rounded-2xl flex items-center justify-center p-8">
        <img
          src={image}
          alt="Why Do You Hate Money by Joey Percia"
          className="w-64 object-contain drop-shadow-2xl transform hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Right Column: Detailed Specs */}
      <div className="w-full md:w-1/2 flex flex-col">
        {/* Title & Author */}
        <h1 className="text-3xl font-serif font-bold text-gray-900 leading-tight">
          {bookName}
        </h1>
        <p className="text-sm text-gray-500 mt-2">
          By : <span className="text-gray-700 font-medium">{author}</span>
        </p>

        <div className="divider my-3"></div>

        {/* Genre */}
        <p className="text-sm font-medium text-gray-600">{category}</p>

        <div className="divider my-3"></div>

        {/* Review Paragraph */}
        <div className="text-xs text-gray-400 leading-relaxed space-y-2">
          <p>
            <span className="font-bold text-gray-700 text-sm">Review :</span>{" "}
            {review}
          </p>
        </div>

        {/* Tags Section */}
        <div className="flex items-center gap-3 mt-5">
          <span className="text-xs font-bold text-gray-700">Tag</span>
          <div className="inline-flex gap-1">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="badge bg-green-50 text-green-600 border-none font-medium px-3 py-2 text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="divider my-4"></div>

        {/* Meta Metadata Grid */}
        <div className="grid grid-cols-2 gap-y-3 text-sm border-b border-gray-100 pb-5 mb-6">
          <span className="text-gray-400">Number of Pages:</span>
          <span className="text-gray-800 font-semibold text-right md:text-left">
            {totalPages}
          </span>

          <span className="text-gray-400">Publisher:</span>
          <span className="text-gray-800 font-semibold text-right md:text-left">
            {publisher}
          </span>

          <span className="text-gray-400">Year of Publishing:</span>
          <span className="text-gray-800 font-semibold text-right md:text-left">
            {yearOfPublishing}
          </span>

          <span className="text-gray-400">Rating:</span>
          <span className="text-gray-800 font-semibold text-right md:text-left">
            {rating}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-auto">
          <button
            onClick={() => addToReadList(bookDetails)}
            className="btn btn-outline border-gray-300 hover:bg-gray-50 hover:text-gray-900 rounded-lg px-8 font-medium capitalize text-sm bg-transparent text-gray-700 min-h-0 h-11"
          >
            Read
          </button>
          <button
            onClick={() => addToWishList(bookDetails)}
            className="btn bg-[#5bc0de] hover:bg-[#46b8da] border-none text-white rounded-lg px-8 font-medium capitalize text-sm min-h-0 h-11 shadow-sm"
          >
            Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
