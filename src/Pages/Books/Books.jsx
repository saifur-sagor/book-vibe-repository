import React, { Suspense } from "react";
import Book from "../Book/Book";

const Books = ({ data }) => {
  // const [allBooks, setAllBooks] = useState([]);

  // const bookPromise = fetch("./BookData.json").then((res) => res.json());

  return (
    <div>
      <h1 className="font-bold text-4xl text-center my-5"> All Books here</h1>
      <Suspense>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data?.map((book) => (
            <Book book={book} key={book?.bookId}></Book>
          ))}
        </div>
      </Suspense>
    </div>
  );
};

export default Books;
