import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { FaHeart } from "react-icons/fa";

function Quotes() {

  const quotes = [
    {
      text: "You are stronger than you think.",
      img: "https://cdn-icons-png.flaticon.com/512/4207/4207247.png"
    },
    {
      text: "Healing takes time.",
      img: "https://cdn-icons-png.flaticon.com/512/3588/3588658.png"
    },
    {
      text: "Rest is productive.",
      img: "https://cdn-icons-png.flaticon.com/512/4140/4140047.png"
    }
  ];

  const [likedQuotes, setLikedQuotes] =
    useState(
      JSON.parse(
        localStorage.getItem("likedQuotes")
      ) || []
    );

  const toggleLike = (quote) => {

    let updated;

    const alreadyLiked =
      likedQuotes.some(
        (q) => q.text === quote.text
      );

    if (alreadyLiked) {

      updated = likedQuotes.filter(
        (q) => q.text !== quote.text
      );

    } else {

      updated = [
        ...likedQuotes,
        {
          text: quote.text,
          image: quote.img
        }
      ];

    }

    setLikedQuotes(updated);

    localStorage.setItem(
      "likedQuotes",
      JSON.stringify(updated)
    );
  };

  return (
    <>
      <Navbar />

      <div className="dashboard">

        <h1>Daily Quotes</h1>

        <div className="feature-grid">

          {quotes.map((quote, index) => {

            const isLiked =
              likedQuotes.some(
                (q) => q.text === quote.text
              );

            return (

              <div
                key={index}
                className="card quote-card"
              >

                <FaHeart
                  className={`heart-icon ${
                    isLiked
                      ? "liked-heart"
                      : ""
                  }`}
                  onClick={() =>
                    toggleLike(quote)
                  }
                />

                <img
                  src={quote.img}
                  alt=""
                  width="150"
                />

                <p>{quote.text}</p>

              </div>

            );

          })}

        </div>

      </div>
    </>
  );
}

export default Quotes;