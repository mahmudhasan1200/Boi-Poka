import { useEffect, useState } from "react";
import { BookContext } from "./BookContext";

export function BookProvider({ children }) {
  // Step 1 for LC (initializing data)
  // Wish List
  const [wishlist, setWishlist] = useState(() => {
    const savedWish = localStorage.getItem("wishlist");
    return savedWish ? JSON.parse(savedWish) : [];
  });
  // Read List
  const [readList, setReadList] = useState(() => {
    const savedRead = localStorage.getItem("readList");
    return savedRead ? JSON.parse(savedRead) : [];
  });
  // Step 2 For LC (Updating Data to LC)
  // Wish List
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);
  // Read List
  useEffect(() => {
    localStorage.setItem("readList", JSON.stringify(readList));
  }, [readList]);

  // Wish List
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

  // Read List
  const addToReadList = (book) => {
    const isAlreadyRead = readList.some((item) => item.bookId === book.bookId);
    if (isAlreadyRead) {
      alert("This Book is already dropped");
      return;
    }
    setReadList([...readList, book]);
  };
  return (
    <BookContext.Provider
      value={{ wishlist, addToWishList, readList, addToReadList }}
    >
      {children}
    </BookContext.Provider>
  );
}
