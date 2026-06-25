import { useContext, useState } from "react";
import { GrLocation } from "react-icons/gr";
import { IoIosPerson } from "react-icons/io";
import { RiPageSeparator } from "react-icons/ri";
import { useNavigate } from "react-router";
import { BookContext } from "../Global_Context_Cloud/BookContext";
import DropdownMenu from "./DropDownMenu";

export default function BookTabsLayout() {
  // Simple UI state just to toggle the visual active tabs
  const [activeTab, setActiveTab] = useState("read");

  // Sorting Data
  // 1. Tracking the Sorting selection
  const [sortBy, setSortBy] = useState("");

  // 2. Read List and Wish List data
  const { wishlist, readList } = useContext(BookContext);

  // 3. Select which data layout to map over based on active tab state
  const currentBooks = activeTab === "read" ? readList : wishlist;

  // 4. Making a shallow coppy
  const sortedBooks = [...currentBooks].sort((a, b) => {
    if (sortBy === "rating") {
      return b.rating - a.rating;
    }
    if (sortBy === "totalPages") {
      return b.totalPages - a.totalPages;
    }
    if (sortBy === "yearOfPublishing") {
      return b.yearOfPublishing - a.yearOfPublishing;
    }
    return 0;
  });

  //   Navigate
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto p-6 font-sans">
      {/* Tab Switcher Headers */}
      <div className="flex border-b border-gray-200 mb-6 text-sm">
        <button
          onClick={() => setActiveTab("read")}
          className={`px-6 py-3 border-t border-x rounded-t-xl transition-all font-medium -mb-px ${
            activeTab === "read"
              ? "bg-white border-gray-200 text-gray-800 font-semibold z-10"
              : "bg-transparent border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          Read Books
        </button>
        <button
          onClick={() => setActiveTab("wishlist")}
          className={`px-6 py-3 border-t border-x rounded-t-xl transition-all font-medium -mb-px ${
            activeTab === "wishlist"
              ? "bg-white border-gray-200 text-gray-800 font-semibold z-10"
              : "bg-transparent border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          Wishlist Books
        </button>
      </div>

      {/* Dynamic Render Container */}
      <div className="space-y-6">
        <DropdownMenu sortBy={sortBy} setSortBy={setSortBy}></DropdownMenu>
        {sortedBooks?.length === 0 ? (
          <div className="text-center py-12 text-gray-400 border border-dashed rounded-2xl">
            No books found in this list.
          </div>
        ) : (
          sortedBooks.map((book) => (
            <div
              key={book.bookId}
              className="flex flex-col sm:flex-row items-center sm:items-start gap-6 p-6 border border-gray-200 rounded-3xl bg-white shadow-sm"
            >
              {/* Left Column: Cover Preview Block */}
              <div className="w-40 h-44 bg-gray-50 rounded-2xl flex items-center justify-center p-4 shrink-0">
                <img
                  src={book.image}
                  alt={book.bookName}
                  className="h-full object-contain drop-shadow-md"
                />
              </div>

              {/* Right Column: Title Info & Details Meta */}
              <div className="flex-1 w-full">
                <h3 className="text-xl font-bold text-gray-900 leading-snug">
                  {book.bookName}
                </h3>
                <p className="text-xs text-gray-500 font-medium mt-1">
                  By : {book.author}
                </p>

                {/* Tags and Publication Year Line */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-4 text-xs">
                  <span className="font-bold text-[#131313] font-sans">
                    Tag
                  </span>
                  {book.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-green-600 font-semibold bg-green-50 px-3 py-1 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                  <span className="flex items-center gap-1.5 text-gray-500 ml-0 sm:ml-2">
                    <GrLocation />
                    Year of Publishing: {book.yearOfPublishing}
                  </span>
                </div>

                {/* Publisher & Page Stats Meta Row */}
                <div className="flex flex-wrap items-center gap-6 mt-4 text-xs text-gray-500 border-b border-gray-100 pb-4">
                  <span className="flex items-center gap-1.5">
                    <IoIosPerson />
                    Publisher: {book.publisher}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <RiPageSeparator />
                    Page {book.totalPages}
                  </span>
                </div>

                {/* Footer Badges & Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
                  <div className="flex items-center gap-3 text-xs font-medium">
                    <span className="bg-blue-50 text-blue-500 px-4 py-2 rounded-full">
                      Category: {book.category}
                    </span>
                    <span className="bg-orange-50 text-orange-400 px-4 py-2 rounded-full">
                      Rating: {book.rating}
                    </span>
                  </div>
                  <button
                    onClick={() => navigate(`/bookDetails/${book.bookId}`)}
                    className="btn btn-sm h-10 px-5 bg-[#23be0a] hover:bg-[#1fa308] border-none text-white font-medium capitalize rounded-full min-h-0 shadow-sm text-xs"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
