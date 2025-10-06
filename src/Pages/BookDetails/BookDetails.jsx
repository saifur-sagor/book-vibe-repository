import React from "react";
import { useLoaderData, useParams } from "react-router-dom";
import { addToStoredDB } from "../Utility/Utility";

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  const singleBook = data.find((book) => book.bookId === bookId);
  const { bookName, image } = singleBook;
  // console.log(id, data);
  const handleMarkAsRead = (id) => {
    // Store with id
    // where to store
    // array of collection
    // if book already exist the show a alert
    // if book not stored then push in the collection of array
    addToStoredDB(id);
  };
  return (
    <div className="max-w-[300px] mx-auto mt-5">
      <img src={image} alt="book" className="h-[400px] w-[300px]" />
      <h2 className="font-bold text-3xl">{bookName}</h2>
      <button
        onClick={() => handleMarkAsRead(id)}
        className="btn btn-success m-2"
      >
        Mark as Read
      </button>
      <button className="btn btn-warning m-2">Add to Wishlist</button>
    </div>
  );
};

export default BookDetails;
