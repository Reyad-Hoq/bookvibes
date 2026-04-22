import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Homepage from "../Pages/Homepage/HomePage"
import Bookspage from "../Pages/Bookspage"
import Wishlistpage from "../Pages/Wishlistpage"
import Errorpage from "../Pages/ErrorPage/Errorpage"
import { Suspense } from "react";
import BookDetails from "../Pages/BookDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true,
        element: <Homepage />
      },
      {
        path: "books",
        element: <Bookspage />
      },
      {
        path: "wishlist",
        element: <Wishlistpage />
      },
      {
        path: "bookDetails/:id",
        loader: () => fetch('/data/booksData.json'),
        element: <BookDetails />
      }
    ],
    errorElement: <Errorpage />
  },
],
  {
    fallbackElement: <div>Loading.....</div>
  }
)