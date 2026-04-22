import React from 'react';
import { Link, NavLink } from 'react-router';

const Card = ({ book }) => {
  return (
    <Link to={`/bookDetails/${book.bookId}`}>
      <div className="card bg-base-100 shadow-sm my-5">
        <figure>
          <img
            src={book.image}
            alt={book.bookName}
            className='h-64' />
        </figure>
        <div className="card-body">
          <div className='flex items-center gap-3'>
            {book.tags.map((tag, ind) => (
              <div key={ind} className="badge badge-soft badge-success font-semibold">{tag}
              </div>
            ))}
          </div>
          <h2 className="card-title">
            {book.bookName}
          </h2>
          <p>{book.author}</p>
          <div className="card-actions justify-between border-t border-dotted border-gray-300 py-3">
            <div className="badge badge-outline">{book.category}</div>
            <div className="badge badge-outline">{book.rating}</div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Card;