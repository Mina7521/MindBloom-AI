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
        "https://cdn-icons-png.flaticon.com/512/616/616408.png",
      food: "🥕",
      foodName: "Carrots",
      gameItem: "🥕",
      gameText: "Catch the carrots"
    },

    {
      id: "cat",
      name: "Cat",
      image:
        "https://cdn-icons-png.flaticon.com/512/616/616430.png",
      food: "🐟",
      foodName: "Fish",
      gameItem: "🐟",
      gameText: "Catch the fish"
    },

    {
      id: "panda",
      name: "Panda",
      image:
        "https://cdn-icons-png.flaticon.com/128/8372/8372297.png",
      food: "🎋",
      foodName: "Bamboo",
      gameItem: "🎋",
      gameText: "Collect bamboo sticks"
    },

    {
      id: "fox",
      name: "Fox",
      image:
        "https://cdn-icons-png.flaticon.com/128/616/616519.png",
      food: "🍗",
      foodName: "Chicken",
      gameItem: "🍗",
      gameText: "Catch the chicken"
    },

    {
      id: "penguin",
      name: "Penguin",
      image:
        "https://cdn-icons-png.flaticon.com/128/826/826912.png",
      food: "🦐",
      foodName: "Shrimp",
      gameItem: "🦐",
      gameText: "Catch the shrimp"
    },

    {
      id: "plant",
      name: "Plant Buddy",
      image:
        "https://cdn-icons-png.flaticon.com/512/628/628324.png",
      food: "💧",
      foodName: "Water",
      gameItem: "💧",
      gameText: "Collect water drops"
    }
  ];

  // STATES
  const [selectedPet, setSelectedPet] =
    useState(null);

  const [coins, setCoins] =
    useState(0);

  const [dayStreak, setDayStreak] =
    useState(1);

  const [lastVisit, setLastVisit] =
    useState("");

  const [message, setMessage] =
    useState(
      "Take care of your companion 🌸"
    );

  // FEED SYSTEM
  const [feedCount, setFeedCount] =
    useState(0);

  const [lastFeedDate, setLastFeedDate] =
    useState("");

  // FEED TIMER
  const [feedTimer, setFeedTimer] =
    useState(0);

  const [canFeed, setCanFeed] =
    useState(true);

  const [nextFeedTime, setNextFeedTime] =
    useState(null);

  // PET EATING
  const [isEating, setIsEating] =
    useState(false);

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

      setSelectedPet(
        savedPet.selectedPet
      );

      setCoins(
        savedPet.coins || 0
      );

      setDayStreak(
        savedPet.dayStreak || 1
      );

      setLastVisit(
        savedPet.lastVisit || ""
      );

      setFeedCount(
        savedPet.feedCount || 0
      );

      setLastFeedDate(
        savedPet.lastFeedDate || ""
      );

      setFeedTimer(
        savedPet.feedTimer || 0
      );

      setCanFeed(
        savedPet.canFeed !== false
      );

      setNextFeedTime(
        savedPet.nextFeedTime || null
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
        lastVisit,
        feedCount,
        lastFeedDate,
        feedTimer,
        canFeed,
        nextFeedTime
      })
    );

  }, [
    selectedPet,
    coins,
    dayStreak,
    lastVisit,
    feedCount,
    lastFeedDate,
    feedTimer,
    canFeed,
    nextFeedTime,
    storageKey
  ]);

  // DAILY SYSTEM
  useEffect(() => {

    const today =
      new Date().toDateString();

    // FIRST TIME
    if (!lastVisit) {

      setLastVisit(today);

      setLastFeedDate(today);

      return;
    }

    // RESET ONLY NEXT DAY
    if (lastVisit !== today) {

      setDayStreak((prev) => prev + 1);

      setCoins((prev) => prev + 20);

      setFeedCount(0);

      setLastVisit(today);

      setLastFeedDate(today);

      setCanFeed(true);

      setFeedTimer(0);

      setNextFeedTime(null);

      setMessage(
        "Your companion grew today 🌸"
      );
    }

  }, [lastVisit]);

  // FEED TIMER
  useEffect(() => {

    let timer;

    if (nextFeedTime) {

      timer = setInterval(() => {

        const now =
          new Date().getTime();

        const distance =
          nextFeedTime - now;

        // TIMER FINISHED
        if (distance <= 0) {

          setCanFeed(true);

          setFeedTimer(0);

          setNextFeedTime(null);

          clearInterval(timer);

        } else {

          setCanFeed(false);

          setFeedTimer(distance);
        }

      }, 1000);
    }

    return () => clearInterval(timer);

  }, [nextFeedTime]);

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

  // FORMAT TIMER
  const formatTime = (time) => {

    const hours =
      Math.floor(
        time / (1000 * 60 * 60)
      );

    const minutes =
      Math.floor(
        (time % (1000 * 60 * 60)) /
        (1000 * 60)
      );

    const seconds =
      Math.floor(
        (time % (1000 * 60)) / 1000
      );

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  // FEED PET
  const feedPet = () => {

    const today =
      new Date().toDateString();

    // RESET NEXT DAY
    if (
      lastFeedDate &&
      lastFeedDate !== today
    ) {

      setFeedCount(0);

      setLastFeedDate(today);
    }

    // LIMIT
    if (feedCount >= 5) {

      setMessage(
        `${selectedPet.name} already ate enough today 🥺`
      );

      return;
    }

    // TIMER BLOCK
    if (!canFeed) {

      setMessage(
        `Next feeding available in ${formatTime(feedTimer)} ⏳`
      );

      return;
    }

    const updatedFeed =
      feedCount + 1;

    setFeedCount(updatedFeed);

    setLastFeedDate(today);

    setCoins((prev) => prev + 10);

    // 1 HOUR TIMER
    const oneHourLater =
      new Date().getTime() +
      (60 * 60 * 1000);

    setNextFeedTime(oneHourLater);

    setCanFeed(false);

    // SAVE IMMEDIATELY
    localStorage.setItem(
      storageKey,
      JSON.stringify({
        selectedPet,
        coins: coins + 10,
        dayStreak,
        lastVisit,
        feedCount: updatedFeed,
        lastFeedDate: today,
        feedTimer,
        canFeed: false,
        nextFeedTime: oneHourLater
      })
    );

    // EATING ANIMATION
    setIsEating(true);

    setTimeout(() => {

      setIsEating(false);

    }, 3000);

    const messages = [
      `${selectedPet.name} loved the ${selectedPet.foodName} 💖`,
      `Yummy ${selectedPet.food} ✨`,
      `${selectedPet.name} feels happier 🌸`,
      `So tasty ${selectedPet.food} 🥺`
    ];

    const random =
      messages[
        Math.floor(
          Math.random() *
          messages.length
        )
      ];

    setMessage(
      `${random} +10 coins 🪙`
    );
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

    const rewardChance =
      Math.random();

    if (rewardChance > 0.7) {

      setCoins((prev) => prev + 5);

      setMessage(
        `${random} +5 bonus coins 🪙`
      );

    } else {

      setMessage(random);
    }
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

  // COLLECT FOOD
  const collectFood = () => {

    const nextScore =
      gameScore + 1;

    setGameScore(nextScore);

    moveFood();

    // WIN GAME
    if (nextScore >= 8) {

      setGameMode(false);

      setCoins((prev) => prev + 30);

      setMessage(
        `${selectedPet.name} had so much fun 🎉 +30 coins`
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
                  className={`pet-image ${
                    isEating
                      ? "pet-eating"
                      : ""
                  }`}
                  style={{
                    width: `${getPetSize()}px`
                  }}
                />

                {isEating && (

                  <div className="pet-food-animation">

                    {selectedPet.food}

                  </div>

                )}

              </div>

              {/* STATS */}
              <div className="xp-section">

                <h2>
                  🌸 Day {dayStreak}
                </h2>

                <h3>
                  🪙 {coins} Coins
                </h3>

                {feedCount >= 5 ? (

                  <p>
                    ✅ Feeding completed for today
                  </p>

                ) : (

                  <p>
                    {selectedPet.food} Feed Left:
                    {" "}
                    {5 - feedCount}
                  </p>

                )}

                {!canFeed && (

                  <p>
                    ⏳ Next Feeding:
                    {" "}
                    {formatTime(feedTimer)}
                  </p>

                )}

              </div>

              {/* MESSAGE */}
              <div className="pet-message">
                {message}
              </div>

              {/* BUTTONS */}
              <div className="pet-actions">

                <button
                  onClick={feedPet}
                  disabled={!canFeed}
                >
                  {selectedPet.food} Feed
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

              {/* GAME */}
              {gameMode && (

                <div className="pet-game">

                  <h2>
                    {selectedPet.gameText}
                  </h2>

                  <p>
                    Reach 8 points
                  </p>

                  <h3>
                    Score: {gameScore}/8
                  </h3>

                  <div className="game-box">

                    <div
                      className="food-item"
                      onClick={collectFood}
                      style={{
                        top:
                          `${foodPosition.top}px`,
                        left:
                          `${foodPosition.left}px`
                      }}
                    >
                      {selectedPet.gameItem}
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