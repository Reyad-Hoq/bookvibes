import React, { createContext, useState } from 'react';
import { toast } from 'react-toastify';

export const BookContext = createContext();
const BookProvider = ({ children }) => {
  const [readList, setReadList] = useState([])
  const [wishList, setWishList] = useState([])
  const handleMarkAsRead = (currentBook) => {
    // step-1: store book id
    // step-2: where to store
    // step-2: array or collection
    // step-3: if the book is already exist then show a alert or toast
    // step-4: if not added to to book in the array or collection 
    const isExistBook = readList.find(book => book.bookId === currentBook.bookId)

    if (isExistBook) {
      toast.error('The book is already exist in Readlist');
    } else {
      setReadList([...readList, currentBook])
      toast.success(`${currentBook.bookName} is Added to the Read List`)
    }
    console.log(currentBook, readList, "bookId")

  };
  const handleWishList = (currentBook) => {
    const isExistBook = wishList.find(book => book.bookId === currentBook.bookId)
    const isExistInReadList = readList.find(book => book.bookId === currentBook.bookId)
    if (isExistInReadList) {
      toast.error("This book is already in Read list");
      return;
    }
    if (isExistBook) {
      toast.error('The book is already exist');
    } else {
      setWishList([...wishList, currentBook])
      toast.success(`${currentBook.bookName} is Added to the Wish List`)
    }
    console.log(currentBook, wishList, "bookId")

  }
  const data = {
    readList,
    setReadList,
    handleMarkAsRead,
    wishList,
    setWishList,
    handleWishList
  }
  return <BookContext.Provider value={data}>
    {children}
  </BookContext.Provider>
};

export default BookProvider;