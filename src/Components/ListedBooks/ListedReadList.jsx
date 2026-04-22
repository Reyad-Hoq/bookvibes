import React, { useContext } from 'react';
import { BookContext } from '../../Context/BookContext';
import Card from '../Ui/Card'
const ListedReadList = () => {
  const { readList } = useContext(BookContext)
  console.log(readList)
  if (readList.length === 0) {
    return (
      <div className='h-[50vh] bg-gray-100 flex items-center justify-center'>
        <h2 className='font-bold text-3xl text-gray-500'>No Readlist Data Available!</h2>
      </div>
    )
  }
  return <div>
    <div className='grid md:grid-cols-3 gap-4'>
      {
        readList.map((book, ind) => (<Card key={ind} book={book} />))
      }
    </div>
  </div>
};

export default ListedReadList;