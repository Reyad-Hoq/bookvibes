import React, { use } from 'react';
import Card from '../../Components/Ui/Card';
const fetchBooks = fetch('data/booksData.json').then(res => res.json())
const Allbooks = () => {
  const books = use(fetchBooks);
  console.log(books);
  return (
    <div className='w-9/12 mx-auto'>
      <h2 className='font-bold text-center'>All Books {books.length} </h2>
      <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-10'>
        {
          books.map(book => {
            return <Card book={book}></Card>
          })
        }
      </div>
    </div>
  );
};

export default Allbooks;