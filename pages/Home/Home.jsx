import React from 'react';
import Banner from '../../src/components/Banner/Banner';
import Books from '../Books/Books.jsx';
import { useLoaderData } from 'react-router';

const Home = () => {
    const data = useLoaderData();

    return (
        <div className='mb-20'>
            <Banner></Banner>
            <Books data={data}></Books>
        </div>
    );
};

export default Home;