import React from 'react';
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { Link } from 'react-router';
import BookDetails from '../BookDetails/BookDetails';


const Book = ({singleBook}) => {

    const {bookName, bookId, image, rating, category, author, tags} = singleBook;

    return (
        <Link to={`/bookDetails/${bookId}`}>
            <div className="card bg-base-100 w-96 shadow-sm p-6 border border-[#13131326] rounded-[16px] font-medium">
                <figure className='bg-[#F3F3F3] rounded-[16px]'>
                    <img className='h-[166px] m-6'
                    src={image}
                    alt="Shoes" />
                </figure>
                <div className="card-body px-0 pb-0">
                    <div className='tags font-medium text-[#23BE0A] flex gap-x-2'>
                        {tags.map(tag=> 
                            <span className='bg-[#23BE0A0D] py-1.5 px-3 rounded-2xl'>{tag}&nbsp;&nbsp;</span>
                        )}
                    </div>
                    <h2 className="card-title font-bold text-[24px]">
                    {bookName}
                    </h2>
                    <p>By : {author}</p>
                    <div className='border-dashed border border-[#13131326] my-2'></div>
                    <div className="card-actions justify-between items-center">
                        <div className="">
                            {category}
                        </div>
                        <div className="flex items-center gap-.5">
                            {rating} &nbsp;&nbsp;<FaRegStarHalfStroke />
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Book;