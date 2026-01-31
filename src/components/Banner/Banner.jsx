import React from 'react';
import booksImage from '../../assets/books.png';

const Banner = () => {
    return (
        <div className='mx-auto flex align-center justify-center py-[100px] px-[80px] bg-[#131313]/5 max-w-[1170px]'>
            <div className='flex gap-[30px] items-center'>
                <div className='flex flex-col justify-items-center items-left max-w-[526px] gap-[30px]'>
                    <h1 className='font-bold text-[56px] font-[playfair display] leading-[1.2]'>Books to freshen up your bookshelf </h1>
                    <button className='btn btn-primary max-w-max'>View The List</button>
                </div>
                <div>
                    <img src={booksImage} alt="" />
                </div>
            </div>
        </div>
    );
};

export default Banner;