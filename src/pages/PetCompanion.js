// src/pages/PetCompanion.js

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/PetCompanion.css";

function PetCompanion() {

  const navigate = useNavigate();

  // ACTIVE USER
  const activeUser =
    JSON.parse(localStorage.getItem("activeUser"));

  const storageKey =
    `petCompanion_${activeUser?.email}`;

  // PETS
  const pets = [
    {
      id: "bunny",
      name: "Bunny",
      image:
        "https://cdn-icons-png.flaticon.com/512/616/616408.png"
    },

    {
      id: "cat",
      name: "Cat",
      image:
        "https://cdn-icons-png.flaticon.com/512/616/616430.png"
    },

    {
      id: "panda",
      name: "Panda",
      image:
        "https://cdn-icons-png.flaticon.com/128/8372/8372297.png"
    },

    {
      id: "fox",
      name: "Fox",
      image:
        "https://cdn-icons-png.flaticon.com/128/616/616519.png"
    },

    {
      id: "penguin",
      name: "Penguin",
      image:
        "https://cdn-icons-png.flaticon.com/128/826/826912.png"
    },

    {
      id: "plant",
      name: "Plant Buddy",
      image:
        "https://cdn-icons-png.flaticon.com/512/628/628324.png"
    }
  ];

  // STATES
  const [selectedPet, setSelectedPet] =
    useState(null);

  const [coins, setCoins] = useState(0);

  const [dayStreak, setDayStreak] =
    useState(1);

  const [lastVisit, setLastVisit] =
    useState("");

  const [message, setMessage] =
    useState(
      "Take care of your companion 🌸"
    );

  // GAME
  const [gameMode, setGameMode] =
    useState(false);

  const [foodPosition, setFoodPosition] =
    useState({
      top: 120,
      left: 120
    });

  const [gameScore, setGameScore] =
    useState(0);

  // LOAD USER DATA
  useEffect(() => {

    const savedPet =
      JSON.parse(
        localStorage.getItem(storageKey)
      );

    if (savedPet) {

      setSelectedPet(savedPet.selectedPet);

      setCoins(savedPet.coins || 0);

      setDayStreak(
        savedPet.dayStreak || 1
      );

      setLastVisit(
        savedPet.lastVisit || ""
      );
    }

  }, [storageKey]);

  // SAVE USER DATA
  useEffect(() => {

    localStorage.setItem(
      storageKey,
      JSON.stringify({
        selectedPet,
        coins,
        dayStreak,
        lastVisit
      })
    );

  }, [
    selectedPet,
    coins,
    dayStreak,
    lastVisit,
    storageKey
  ]);

 useEffect(() => {

  const today =
    new Date().toDateString();

  if (
    lastVisit &&
    lastVisit !== today
  ) {

    setDayStreak((prev) => prev + 1);

    setLastVisit(today);

    setCoins((prev) => prev + 20);

    setMessage(
      "Your companion grew today 🌸"
    );
  }

  // FIRST TIME USER
  if (!lastVisit) {
    setLastVisit(today);
  }

}, [lastVisit]);
  // PET SIZE
  const getPetSize = () => {

    if (dayStreak <= 1) return 150;

    if (dayStreak <= 3) return 190;

    if (dayStreak <= 7) return 240;

    if (dayStreak <= 14) return 290;

    return 340;
  };

  // PET STATUS
  const getMoodReaction = () => {

    if (dayStreak <= 1)
      return "Tiny baby companion 🌱";

    if (dayStreak <= 5)
      return "Your pet trusts you 💖";

    if (dayStreak <= 14)
      return "Best friends forever ✨";

    return "Legendary companion 🌸";
  };

  // FEED PET
  const feedPet = () => {

    setCoins((prev) => prev + 10);

    const messages = [
      "Yummy! Thank you 🍓",
      "Your pet feels loved 💖",
      "Nom nom nom 🌸",
      "Your companion is happy ✨",
      "You made your pet smile 🥺"
    ];

    const random =
      messages[
        Math.floor(
          Math.random() *
          messages.length
        )
      ];

    setMessage(random);
  };

  // HUG PET
  const hugPet = () => {

    const hugs = [
      "Your pet hugs you warmly 🥺",
      "Everything will be okay 🌸",
      "Your companion loves you 💖",
      "You are doing your best ✨"
    ];

    const random =
      hugs[
        Math.floor(
          Math.random() *
          hugs.length
        )
      ];

    setMessage(random);
  };

  // START GAME
  const startGame = () => {

    setGameMode(true);

    setGameScore(0);

    moveFood();
  };

  // MOVE FOOD
  const moveFood = () => {

    const top =
      Math.random() * 240;

    const left =
      Math.random() * 240;

    setFoodPosition({
      top,
      left
    });
  };

  // FEED GAME
  const collectFood = () => {

    setGameScore((prev) => prev + 1);

    setCoins((prev) => prev + 5);

    moveFood();

    if (gameScore >= 7) {

      setGameMode(false);

      setCoins((prev) => prev + 30);

      setMessage(
        "Your pet had so much fun today 🎉"
      );
    }
  };

  return (
    <>
      <Navbar />

      <div className="pet-page">

        {/* BACK BUTTON */}
        <button
          className="pet-back-btn"
          onClick={() => navigate("/home")}
        >
          ← Back
        </button>

        {/* BLOBS */}
        <div className="pet-blob pet-blob1"></div>
        <div className="pet-blob pet-blob2"></div>

        <div className="pet-container">

          {!selectedPet ? (

            <div className="pet-select-card">

              <h1>
                Choose Your Companion 🌸
              </h1>

              <p>
                Your healing helps your
                companion grow.
              </p>

              <div className="pet-grid">

                {pets.map((pet) => (

                  <div
                    key={pet.id}
                    className="pet-option"
                    onClick={() =>
                      setSelectedPet(pet)
                    }
                  >

                    <img
                      src={pet.image}
                      alt={pet.name}
                    />

                    <h3>{pet.name}</h3>

                  </div>

                ))}

              </div>

            </div>

          ) : (

            <div className="pet-card">

              <h1>
                {selectedPet.name}
              </h1>

              <p className="pet-subtitle">
                {getMoodReaction()}
              </p>

              {/* PET IMAGE */}
              <div className="pet-image-wrapper">

                <img
                  src={selectedPet.image}
                  alt={selectedPet.name}
                  className="pet-image"
                  style={{
                    width: `${getPetSize()}px`
                  }}
                />

              </div>

              {/* STATS */}
              <div className="xp-section">

                <h2>
                  🌸 Day {dayStreak}
                </h2>

                <h3>
                  🪙 {coins} Coins
                </h3>

              </div>

              {/* TOMORROW UNLOCK */}
              <div className="next-unlock">

                <h3>
                  🔒 Tomorrow Unlock
                </h3>

                <p>
                  New accessory for your pet ✨
                </p>

              </div>

              {/* MESSAGE */}
              <div className="pet-message">
                {message}
              </div>

              {/* BUTTONS */}
              <div className="pet-actions">

                <button
                  onClick={feedPet}
                >
                  🍓 Feed Pet
                </button>

                <button
                  onClick={hugPet}
                >
                  💖 Hug
                </button>

                <button
                  onClick={startGame}
                >
                  🎮 Play
                </button>

              </div>

              {/* MINI GAME */}
              {gameMode && (

                <div className="pet-game">

                  <h2>
                    Feed Your Pet 🍓
                  </h2>

                  <p>
                    Feed 8 strawberries
                  </p>

                  <h3>
                    Score: {gameScore}/8
                  </h3>

                  <div className="game-box">

                    <div
                      className="food-item"
                      onClick={collectFood}
                      style={{
                        top: `${foodPosition.top}px`,
                        left: `${foodPosition.left}px`
                      }}
                    >
                      🍓
                    </div>

                  </div>

                </div>

              )}

            </div>

          )}

        </div>

      </div>
    </>
  );
}

export default PetCompanion;