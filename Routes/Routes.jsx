import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root.jsx";
import ErrorPage from "../pages/ErrorPage/ErrorPage.jsx";
import Home from "../pages/Home/Home.jsx";
import About from "../pages/About/About.jsx"
import BookDetails from "../pages/BookDetails/BookDetails.jsx";
import ReadList from "../pages/ReadList/ReadList.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage />,
    children: [
      { 
        index: true,
        path: '/',
        loader:()=>fetch('booksData.json'),
        Component: Home,
      },
      {
        path: '/about',
        Component: About
      },
      {
        path: '/readList',
        loader: ()=> fetch('./booksData.json'),
        Component: ReadList
      },
      {
        path: '/bookDetails/:id',
        loader: ()=> fetch('./booksData.json'),
        Component: BookDetails
      } 
    ],
  },
]);
