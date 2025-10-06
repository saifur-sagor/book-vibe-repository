import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredBook } from "../Utility/Utility";
import Book from "../Book/Book";

const ReadList = () => {
  const [readList, setReadList] = useState([]);
  const [sort, setSort] = useState("");
  const data = useLoaderData();
  // console.log(data);
  useEffect(() => {
    const storedBookData = getStoredBook();
    const convertedData = storedBookData.map((id) => parseInt(id));
    const readList = data.filter((book) => convertedData.includes(book.bookId));
    setReadList(readList);
  }, []);
  const handleSort = (type) => {
    setSort(type);
    if (type === "pages") {
      const sortByPage = [...readList].sort(
        (a, b) => a.totalPages - b.totalPages
      );
      setReadList(sortByPage);
    }
    if (type === "rating") {
      const sortByRating = [...readList].sort((a, b) => a.rating - b.rating);
      setReadList(sortByRating);
    }
  };

  return (
    <>
      <div className="w-[100px] mx-auto">
        <details className="dropdown">
          <summary className="btn m-1">Sort by: {sort ? sort : ""}</summary>
          <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
            <li>
              <a onClick={() => handleSort("pages")}>Pages</a>
            </li>
            <li>
              <a onClick={() => handleSort("rating")}>Rating</a>
            </li>
          </ul>
        </details>
      </div>

      <Tabs>
        <TabList>
          <Tab>Read List</Tab>
          <Tab>My wish List</Tab>
        </TabList>

        <TabPanel>
          <h2>Read List {readList.length}</h2>
          {readList.map((b) => (
            <Book key={b.bookId} book={b}></Book>
          ))}
        </TabPanel>
        <TabPanel>
          <h2>My wish List</h2>
        </TabPanel>
      </Tabs>
    </>
  );
};

export default ReadList;
