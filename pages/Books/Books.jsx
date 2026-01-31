import React, { Suspense, useState } from 'react';
import Book from '../Book/Book';

const Books = ({data}) => {
    const [allBooks, setAllBooks] = useState([]);

    return (
        <div className='max-w-[1170px] mx-auto mt-20'>
            <Suspense fallback={<span>Loading....</span>}>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]'>
                    {data.map((singleBook)=>
                        <Book key={singleBook.bookId} singleBook={singleBook}></Book>
                    )}
                </div>
            </Suspense>
        </div>
    );
};

export default Books;