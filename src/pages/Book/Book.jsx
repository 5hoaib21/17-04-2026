import React, { use } from "react";
import { IoStarHalfOutline } from "react-icons/io5";
import { Link } from "react-router";

const Book = ({ singleBook }) => {
  // console.log(singleBook);
  // const data = use(bookPromise);
  // console.log(data);

  const {
    bookName,
    publisher,
    bookId,
    tags,
    yearOfPublishing,
    author,
    category,
    image,
    rating,
  } = singleBook;

  return (
    <Link to={`/bookDetails/${bookId}`}>
      <div className="card bg-base-100  border-2 shadow-2xl">
        <figure className="p-4 bg-gray-200 w-2/3 mx-auto">
          <img
            // height={}
            src={image}
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <div className="flex justify-around">
            {tags.map((tag) => (
              <button className="badge badge-info">{tag}</button>
            ))}
          </div>
          <h2 className="card-title">
            {bookName}
            <div className="badge badge-secondary">{yearOfPublishing}</div>
          </h2>
          <p>Book by: {publisher}</p>
          <div className="divider"></div>
          <div className="card-actions justify-end">
            <div className="badge badge-outline">{category}</div>
            <div className="badge badge-outline">
              {rating}
              <IoStarHalfOutline />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
