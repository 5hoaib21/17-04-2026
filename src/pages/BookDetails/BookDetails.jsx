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
  return (
    <div>
      <img className="w-[100px]" src={image} alt="" />
      <h5>{bookName}</h5>
      <button className="btn btn-accent">Read</button>
      <button className="btn btn-primary">WishList</button>
    </div>
  );
};

export default BookDetails;
