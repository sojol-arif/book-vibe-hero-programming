import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import  {getStoreReadBook} from '../../utility/addToDb.js';
import Book from '../Book/Book.jsx';

const ReadList = () => {
    const [readList, setReadList] = useState([]);
    const [sort, setSort] = useState([]);


    const data = useLoaderData();

    const handleSort = (type) => {
        setSort(type);

        if(type == "pages"){
           const sortedByPage = [...readList].sort((a,b) => a.totalPages - b.totalPages);
           setReadList(sortedByPage);
        }

        if(type == "pages"){
           const sortedByRating = [...readList].sort((a,b) => a.rating - b.rating);
            setReadList(sortedByRating);
        }
    }

    useEffect(() => {
        const storeBookData = getStoreReadBook();
        
        const ConvertedStoredBooks = storeBookData.map(id => parseInt(id));
        const myReadList = data.filter(book => ConvertedStoredBooks.includes(book.bookId));

        console.log(myReadList);
        setReadList(myReadList);

    }, []);

    return (
        <div className='max-w-[1170px] mx-auto py-15'>
            <details className="dropdown">
                <summary className="btn m-1">Sort by: {sort?sort: ""}</summary>
                <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                    <li><a onClick={()=>handleSort("pages")}>Pages</a></li>
                    <li><a onClick={()=>handleSort("ratio")}>Ratio</a></li>
                </ul>
            </details>
            <Tabs>
                <TabList>
                    <Tab>Read Book List</Tab>
                    <Tab>My Wish List</Tab>
                </TabList>

                <TabPanel>
                    <h2> Read List Length: {readList.length}</h2>
                    <div>

                        {readList.map(b => <Book key={b.bookId} singleBook={b}></Book>)}
                    </div>
                </TabPanel>
                <TabPanel>
                    <h2> My Wish List </h2>
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default ReadList;