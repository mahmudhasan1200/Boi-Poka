export default function DropdownMenu({ sortBy, setSortBy }) {
  return (
    <div className="flex justify-center mb-8 font-sans">
      <div className="dropdown">
        {/* The Trigger Button */}
        <div
          tabIndex={0}
          role="button"
          className="btn bg-[#23be0a] hover:bg-[#1fa308] border-none text-white font-semibold px-6 h-12 text-base rounded-xl gap-2 flex items-center shadow-sm min-h-0"
        >
          Sort By
          {/* Chevron Down Icon */}
          <svg
            xmlns="http://w3.org"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-4 h-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m19.5 8.25-7.5 7.5-7.5-7.5"
            />
          </svg>
        </div>
        <div>
          {/* Sort Data  */}
          {sortBy === "rating" && "Sorted by: Rating"}
          {sortBy === "totalPages" && "Sorted by: Number of Pages"}
          {sortBy === "yearOfPublishing" && "Sorted by: Publishing Year"}
        </div>
        {/* The Dropdown Menu List */}
        <ul
          tabIndex={0}
          className="dropdown-content menu p-2 bg-gray-50 border border-gray-200 rounded-xl w-52 shadow-md z-[1] mt-2 text-center text-gray-600 gap-1 font-medium"
        >
          <li>
            <button
              onClick={() => setSortBy("rating")}
              className="py-2.5 justify-center hover:bg-gray-100 rounded-lg active:!bg-gray-200 active:!text-gray-800"
            >
              Rating
            </button>
          </li>
          <li>
            <button
              onClick={() => setSortBy("totalPages")}
              className="py-2.5 justify-center hover:bg-gray-100 rounded-lg active:!bg-gray-200 active:!text-gray-800"
            >
              Number of pages
            </button>
          </li>
          <li>
            <button
              onClick={() => setSortBy("yearOfPublishing")}
              className="py-2.5 justify-center hover:bg-gray-100 rounded-lg active:!bg-gray-200 active:!text-gray-800"
            >
              Publishing year
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}
