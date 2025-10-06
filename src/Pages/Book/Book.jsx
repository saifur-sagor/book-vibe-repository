import React, { use } from "react";
import { IoMdStarHalf } from "react-icons/io";
import { Link } from "react-router-dom";

const Book = ({ book }) => {
  //   const data = use(bookPromise);
  //   console.log(data);
  const { bookName, bookId, author, image, rating, category, publisher, tags } =
    book || {};
  // console.log(book);
  return (
    <Link to={`/bookDetails/${bookId}`}>
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure className="p-3 h-[300px] w-[250px] bg-gray-200 mx-auto">
          <img src={image} alt="Book" className="p-3" />
        </figure>
        <div className="card-body">
          <div className="flex justify-center space-x-8">
            {tags?.map((tag) => (
              <button>{tag}</button>
            ))}
          </div>
          <h2 className="card-title">
            {bookName}
            <div className="badge badge-secondary">{author}</div>
          </h2>
          <p>Published by {publisher}</p>
          <div className="card-actions justify-end">
            <div className="badge badge-outline">{category}</div>
            <div className="badge badge-outline">
              <IoMdStarHalf />
              {rating}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
