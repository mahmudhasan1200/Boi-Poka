import { useState } from "react";
import { BookContext } from "./BookContext";

export function BookProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);

  const addToWishList = (book) => {
    const isAlreadyWishListed = wishlist.some(
      (item) => item.bookId === book.bookId,
    );
    if (isAlreadyWishListed) {
      alert("This book is already in your wishlist.");
      return;
    }
    setWishlist([...wishlist, book]);
  };

  return (
    <BookContext.Provider value={{ wishlist, addToWishList }}>
      {children}
    </BookContext.Provider>
  );
}
