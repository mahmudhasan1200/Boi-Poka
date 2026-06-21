import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import BookDetails from "../BookDetails/BookDetails";
import BannerAndBooks from "../Header/BannerAndBooks";
import ListedBooks from "../ListedBooks/ListedBooks";

const router = createBrowserRouter([
  {
    id: "root",
    path: "/",
    Component: Root,
    loader: () => fetch("/booksData.json"),
    children: [
      {
        path: "/",
        Component: BannerAndBooks,
      },
      {
        path: "/bookDetails/:bookId",
        Component: BookDetails,
      },
      {
        path: "/listedBooks",
        Component: ListedBooks,
      },
    ],
  },
]);

export default router;
