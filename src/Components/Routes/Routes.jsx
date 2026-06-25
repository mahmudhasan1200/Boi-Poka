import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import BookDetails from "../BookDetails/BookDetails";
import BannerAndBooks from "../Header/BannerAndBooks";
import ListedBooks from "../ListedBooks/ListedBooks";
import ChartOfPages from "../PagesToRead/ChartOfPages";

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
      {
        path: "/pagesToRead",
        Component: ChartOfPages,
      },
    ],
  },
]);

export default router;
