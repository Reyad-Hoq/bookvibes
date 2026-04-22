import React, { useContext } from 'react';
import { BookContext } from '../../Context/BookContext';
import Card from '../Ui/Card';

const ListedWishList = () => {
  const { wishList } = useContext(BookContext)
  console.log(wishList)

  if (wishList.length === 0) {
    return (
      <div className='h-[50vh] bg-gray-100 flex items-center justify-center'>
        <h2 className='font-bold text-3xl'>No Wishlist Data Available!</h2>
      </div>
    )
  }
  return <div>
    <div className='grid md:grid-cols-3 gap-4'>
      {
        wishList.map((book, ind) => (<Card key={ind} book={book} />))
      }
    </div>
  </div>
};

export default ListedWishList;