import { FaRegStar } from "react-icons/fa";
import { NavLink } from "react-router";
const Book = ({ bookData }) => {
  const { bookName, author, image, rating, category, tags, bookId } = bookData;

  return (
    <NavLink to={`bookDetails/${bookId}`}>
      <div className="card w-96 bg-white border border-gray-200 rounded-3xl p-6 shadow-sm font-sans">
        {/* Image Wrapper */}
        <figure className="bg-gray-100 rounded-2xl p-8 mb-5">
          <img
            src={image}
            alt="Book Cover"
            className="h-48 object-contain shadow-2xl -rotate-2"
          />
        </figure>

        {/* Content Body */}
        <div className="flex flex-col gap-4">
          {/* Badges / Tags */}
          <div className="flex gap-2">
            <span className="badge badge-lg bg-green-50 text-green-600 border-none font-semibold px-4 py-3">
              {category}
            </span>
            {tags.map((tag, index) => (
              <span
                key={index}
                className="badge badge-lg bg-green-50 text-green-600 border-none font-semibold px-4 py-3"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Typography */}
          <div>
            <h2 className="text-2xl font-serif font-bold text-gray-900 leading-tight">
              {bookName}
            </h2>
            <p className="text-sm text-gray-500 mt-2">
              By : <span className="text-gray-700 font-medium">{author}</span>
            </p>
          </div>

          {/* Divider Line */}
          <div className="border-t border-dashed border-gray-200 my-1"></div>

          {/* Footer Stats */}
          <div className="flex justify-between items-center text-gray-600 text-sm font-medium">
            <span>{category}</span>
            <div className="flex items-center gap-1">
              <span>{rating}</span>
              {/* Rating Star Outline Icon */}
              <FaRegStar className="" />
            </div>
          </div>
        </div>
      </div>
    </NavLink>
  );
};

export default Book;
