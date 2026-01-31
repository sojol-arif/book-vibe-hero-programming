import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoreDb } from "./../../utility/addToDb"
 import { ToastContainer, toast } from 'react-toastify';

const BookDetails = () => {
    const {id} = useParams();
    const bookid = parseInt(id);
    const data = useLoaderData();
    const singleBookData = data.find(singleBook => singleBook.bookId === bookid);

    const { image, bookId, author, bookName, review, totalPages, rating, category, tags, publisher, yearOfPublishing } = singleBookData;

    const handleMarkAsRead = (id) =>{
        addToStoreDb(id);
        toast("Item added in Read List!");
    }

    return (
        <div className='mx-auto max-w-[1170px] my-12'>
            <div className='flex flex-col lg:flex-row gap-12 px-8'>
                <div className='details_image lg:w-[51%] bg-[#F3F3F3] rounded-[16px] flex items px-10 py-10 justify-center'>
                    <img className='max-h-[564px]' src={image} alt="" />
                </div>
                <div className='right-side lg:w-[49%]'>
                    <h1 className='text-[40px]'>{bookName}</h1>
                    <p className='text-[20px]'>By: {author}</p>
                    <div className='border border-[#13131326] my-2'></div>
                    <p className='text-[20px]'>Fiction</p>
                    <div className='border border-[#13131326] my-2'></div>
                    <p className='mt-4'><strong>Review:</strong> {review}</p>
                    <div className='mt-4 flex gap-4 items-center'>
                        <strong>Tags:</strong>
                        <ul className='flex gap-3'>
                            {tags.map(tag => 
                                (
                                    <li className='bg-[#23BE0A0D] py-1.5 px-3 rounded-2xl text-[#23BE0A] font-medium'>{tag}</li>
                                )
                            )}
                        </ul>
                    </div>
                    <div className='border border-[#13131326] my-2'></div>
                    <table className='table-auto table-list my-4'>
                        <tbody>
                            <tr>
                                <td>Number of Pages:</td>
                                <td><strong>{totalPages}</strong></td>
                            </tr>
                            <tr>
                                <td>Publisher:</td>
                                <td><strong>{publisher}</strong></td>
                            </tr>
                            <tr>
                                <td>Year of Publishing:</td>
                                <td><strong>{yearOfPublishing}</strong></td>
                            </tr> 
                            <tr>
                                <td>Rating:</td>
                                <td><strong>{rating}</strong></td>
                            </tr> 
                        </tbody>
                    </table>
                    <div className='btn_box'>
                        <button className='border rounded-[8px] px-8 py-2 mr-4 text-[18px] hover:bg-[#50B1C9] hover:text-[#fff] duration-300' onClick={()=>handleMarkAsRead(id)}>Read</button>
                        <button className='bg-[rgba(19,19,19, .30] text-[18px] px-8 py-2 text-[#fff] bg-[#50B1C9] rounded-[8px] duration-300'>Wishlist</button>
                    </div>
                </div>
            </div>
            <ToastContainer />
        </div>
    );
};

export default BookDetails;