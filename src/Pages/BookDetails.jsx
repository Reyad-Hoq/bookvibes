import React, { useContext, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { BookContext } from '../Context/BookContext';

const BookDetails = () => {
  const books = useLoaderData();
  const { id } = useParams();

  const expectedBooks = books.find(book => book.bookId === Number(id))

  const { bookId, bookName, author, image, review, totalPages, rating, category, tags, publisher, yearOfPublishing,
  } = expectedBooks;

  const { handleMarkAsRead, handleWishList } = useContext(BookContext);
  return (
    <div className='w-9/12 mx-auto my-5'>
      <div className="card lg:card-side bg-base-100 shadow-sm justify-between items-center">
        <figure>
          <img
            src={image}
            alt={bookName}
            className='h-100 ' />
        </figure>
        <div className=" space-y-3 w-1/2">
          <h2 className="card-title text-2xl">{bookName}</h2>
          <h2 className="card-title">By        {author}</h2>
          <p className='border-y py-2.5'>{category}</p>
          <p>Review: {review}</p>
          <div>
            {
              tags.map((tag, ind) => (
                <div key={ind}
                  className='badge badge-soft badge-success font-bold'>
                  {tag}
                </div>
              ))
            }
          </div>
          <div className="card-actions flex-col border-t">
            <div className='flex flex-col space-y-2'>
              <span>Number of pages: {totalPages}</span>
              <span>Publisher: {publisher}</span>
              <span>Publishing Time: {yearOfPublishing}</span>
            </div>
            <div className='flex gap-5'>
              <button onClick={() => handleMarkAsRead(expectedBooks)} className="btn ">Mark as Read</button>
              <button onClick={() => handleWishList(expectedBooks)} className="btn btn-primary">Add to wishlist</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;