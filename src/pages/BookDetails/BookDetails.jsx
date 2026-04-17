import React from "react";
import { useLoaderData, useParams } from "react-router";

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  const oneBook = data.find((book) => book.bookId == bookId);
  if (!oneBook) {
    return <p>Book not found</p>;
  }
  console.log(oneBook, "oneBook from bookdetails");
  const { bookName, image } = oneBook;

  const handleMarkAsReade = (id) => {
    // Store with id
    // Where to store
    // array or collection
    // if book already exist then show a alert
    // if book not exist then push to the collection of array
  };
  return (
    <div className="">
      <img className="w-[100px]" src={image} alt="" />
      <h5>{bookName}</h5>
      <button onClick={() => handleMarkAsReade(id)} className="btn btn-accent">
        Mark as Read
      </button>
      <button className="btn btn-primary"> Add to WishList</button>
    </div>
  );
};

export default BookDetails;
