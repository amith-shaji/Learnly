import React, { useState } from "react";
import './Login.css';
const EcoHeroAdventure = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [ecoPoints, setEcoPoints] = useState(0); 

  const storySteps = [
    {
      title: "Welcome to the Eco Hero Adventure!",
      content:
        "Hi there! The Earth needs your help to stay clean and green. Are you ready to become an Eco Hero?",
      image: "🌍",
      choices: [
        { text: "Yes, let's go!", nextStep: 1, points: 0 },
        { text: "Not sure...", nextStep: 0, points: 0 },
      ],
    },
    {
      title: "Recycling Challenge",
      content:
        "You see a plastic bottle on the ground. What do you do?",
      image: "🧴",
      choices: [
        { text: "Pick it up and recycle it!", nextStep: 2, points: 10 },
        { text: "Leave it there.", nextStep: 3, points: -5 },
      ],
    },
    {
      title: "Great Job!",
      content:
        "You recycled the bottle and saved it from polluting the Earth. You earned 10 Eco Points!",
      image: "♻️",
      choices: [{ text: "What's next?", nextStep: 4, points: 0 }],
    },
    {
      title: "Oops!",
      content:
        "Leaving trash on the ground harms the environment. Let's try to do better next time!",
      image: "🚯",
      choices: [{ text: "I’ll do better!", nextStep: 4, points: 0 }],
    },
    {
      title: "Saving Water",
      content:
        "You notice a tap is left running. What do you do?",
      image: "🚰",
      choices: [
        { text: "Turn it off immediately!", nextStep: 5, points: 10 },
        { text: "Ignore it.", nextStep: 6, points: -5 },
      ],
    },
    {
      title: "Water Saver!",
      content:
        "You saved water, a precious resource! You earned 10 Eco Points!",
      image: "💧",
      choices: [{ text: "Next challenge!", nextStep: 7, points: 0 }],
    },
    {
      title: "Water Waster...",
      content:
        "Leaving the tap running wastes water. Remember to turn it off next time!",
      image: "💦",
      choices: [{ text: "I’ll remember!", nextStep: 7, points: 0 }],
    },
    {
      title: "Planting Trees",
      content:
        "You find a small sapling. Do you want to plant it?",
      image: "🌱",
      choices: [
        { text: "Yes, let's plant it!", nextStep: 8, points: 20 },
        { text: "No, I’m busy.", nextStep: 9, points: -10 },
      ],
    },
    {
      title: "Tree Hero!",
      content:
        "You planted a tree! Trees give us clean air and shade. You earned 20 Eco Points!",
      image: "🌳",
      choices: [{ text: "What’s next?", nextStep: 10, points: 0 }],
    },
    {
      title: "Missed Opportunity",
      content:
        "Planting trees helps the Earth. Maybe you can plant one next time!",
      image: "🍃",
      choices: [{ text: "I’ll try!", nextStep: 10, points: 0 }],
    },
    {
        title: "Reduce Plastic Use",
        content: "At the store, you're offered a plastic bag. What do you do?",
        image: "🛍️",
        choices: [
          { text: "Use my reusable bag!", nextStep: 11, points: 15 },
          { text: "Accept the plastic bag", nextStep: 12, points: -10 },
        ],
      },
      {
        title: "Plastic Free Champion!",
        content: "Great choice! Reusable bags help reduce plastic pollution in oceans.",
        image: "🌊",
        choices: [{ text: "Next challenge!", nextStep: 13, points: 0 }],
      },
      {
        title: "Plastic Problem",
        content: "Plastic bags take 500+ years to decompose. Try remembering your reusable bag next time!",
        image: "🐢",
        choices: [{ text: "I'll try harder!", nextStep: 13, points: 0 }],
      },
      {
        title: "Save Electricity",
        content: "You leave a room. Do you turn off the lights?",
        image: "💡",
        choices: [
          { text: "Always turn them off!", nextStep: 14, points: 10 },
          { text: "Leave them on", nextStep: 15, points: -5 },
        ],
      },
      {
        title: "Energy Saver!",
        content: "Perfect! Saving electricity helps reduce pollution from power plants.",
        image: "🔋",
        choices: [{ text: "Next mission!", nextStep: 16, points: 0 }],
      },
      {
        title: "Wasted Energy",
        content: "Leaving lights on wastes energy. Try using natural light during the day!",
        image: "🌞",
        choices: [{ text: "Got it!", nextStep: 16, points: 0 }],
      },
      {
        title: "Help Animals",
        content: "You see a bird building a nest with plastic. What do you do?",
        image: "🐦",
        choices: [
          { text: "Safely remove the plastic", nextStep: 17, points: 20 },
          { text: "Leave it alone", nextStep: 18, points: -15 },
        ],
      },
      {
        title: "Wildlife Hero!",
        content: "You saved an animal from dangerous plastic! Animals thank you!",
        image: "🦜",
        choices: [{ text: "Continue journey", nextStep: 19, points: 0 }],
      },
      {
        title: "Danger for Animals",
        content: "Plastic can hurt animals. Always dispose of trash properly!",
        image: "🚯",
        choices: [{ text: "I'll be careful!", nextStep: 19, points: 0 }],
      },
      {
        title: "Composting Food",
        content: "You have fruit peels. Should you throw them in the trash?",
        image: "🍌",
        choices: [
          { text: "No, compost them!", nextStep: 20, points: 15 },
          { text: "Yes, trash is fine", nextStep: 21, points: -10 },
        ],
      },
      {
        title: "Composting Pro!",
        content: "Excellent! Composting creates natural fertilizer for plants!",
        image: "🗑️",
        choices: [{ text: "Next lesson!", nextStep: 22, points: 0 }],
      },
      {
        title: "Wasted Nutrients",
        content: "Food waste in landfills produces harmful gases. Composting is better!",
        image: "🌫️",
        choices: [{ text: "I'll compost!", nextStep: 22, points: 0 }],
      },
      {
        title: "Eco Transportation",
        content: "Need to go nearby. How will you travel?",
        image: "🚗",
        choices: [
          { text: "Walk or bike!", nextStep: 23, points: 20 },
          { text: "Ask for a car ride", nextStep: 24, points: -15 },
        ],
      },
      {
        title: "Green Traveler!",
        content: "Walking/Biking reduces air pollution! You earned bonus points!",
        image: "🚲",
        choices: [{ text: "Keep going!", nextStep: 25, points: 0 }],
      },
      {
        title: "Air Pollution",
        content: "Cars produce CO2. Try walking short distances to help the planet!",
        image: "🌫️",
        choices: [{ text: "I'll walk more!", nextStep: 25, points: 0 }],
      },
      {
        title: "Reusable Bottles",
        content: "You're thirsty. Do you buy a plastic bottle or use your own?",
        image: "💧",
        choices: [
          { text: "Use my reusable bottle!", nextStep: 26, points: 15 },
          { text: "Buy plastic bottle", nextStep: 27, points: -10 },
        ],
      },
      {
        title: "Hydration Hero!",
        content: "Great choice! Reusable bottles reduce plastic waste in landfills.",
        image: "🚰",
        choices: [{ text: "Next challenge!", nextStep: 28, points: 0 }],
      },
      {
        title: "Plastic Mountain",
        content: "Millions of plastic bottles are thrown away daily. Reusable is better!",
        image: "🗻",
        choices: [{ text: "I'll switch!", nextStep: 28, points: 0 }],
      },
      {
        title: "Beach Cleanup",
        content: "You see trash on the beach. What will you do?",
        image: "🏖️",
        choices: [
          { text: "Organize a cleanup!", nextStep: 29, points: 25 },
          { text: "Leave it", nextStep: 30, points: -20 },
        ],
      },
      {
        title: "Ocean Savior!",
        content: "You protected marine life! Turtles and fish thank you!",
        image: "🐠",
        choices: [{ text: "Final mission!", nextStep: 31, points: 0 }],
      },
      {
        title: "Polluted Oceans",
        content: "Beach trash harms sea creatures. Always clean up after yourself!",
        image: "🌊",
        choices: [{ text: "I'll help!", nextStep: 31, points: 0 }],
      },
      {
        title: "Eco-Friendly Gifts",
        content: "Your friend's birthday is coming. What kind of gift will you choose?",
        image: "🎁",
        choices: [
          { text: "Homemade gift!", nextStep: 32, points: 15 },
          { text: "Store-bought plastic toy", nextStep: 33, points: -10 },
        ],
      },
      {
        title: "Thoughtful Friend!",
        content: "Homemade gifts reduce waste and show you care!",
        image: "❤️",
        choices: [{ text: "What's next?", nextStep: 34, points: 0 }],
      },
      {
        title: "Wasteful Packaging",
        content: "Store-bought items often use plastic packaging. Get creative with gifts!",
        image: "🎀",
        choices: [{ text: "I'll make gifts!", nextStep: 34, points: 0 }],
      },
      {
        title: "The Final Test!",
        content: "You've learned so much! Will you pledge to protect the Earth every day?",
        image: "🌍",
        choices: [
          { text: "Yes, I promise!", nextStep: 35, points: 50 },
          { text: "Maybe sometimes", nextStep: 35, points: -30 },
        ],
      },
    {
      title: "The End!",
      content:
        ecoPoints >= 30
          ? "Congratulations, Eco Hero! You earned " + ecoPoints + " points and saved the planet. Here’s your Eco Hero Badge! 🏅"
          : "You earned " + ecoPoints + " points. You did well, but the Earth still needs your help. Try again to become an Eco Hero!",
      image: ecoPoints >= 30 ? "🏅" : "🌍",
      choices: [{ text: "Play Again!", nextStep: 0, points: 0 }],
    },
  ];

  const handleChoice = (nextStep, points) => {
    setEcoPoints(ecoPoints + points); 
    setCurrentStep(nextStep); 
  };

  return (
    <div className="container mt-5 content">
      <div className="card text-center">
        <div className="card-header bg-success text-white">
          <h1>Eco Hero Adventure</h1>
        </div>
        <div className="card-body">
          <div className="story-step">
            <h2 className="card-title">{storySteps[currentStep].title}</h2>
            <p className="lead">{storySteps[currentStep].content}</p>
            <div className="my-4" style={{ fontSize: "3rem" }}>
              {storySteps[currentStep].image}
            </div>
            <div className="d-grid gap-2">
              {storySteps[currentStep].choices.map((choice, index) => (
                <button
                  key={index}
                  className="btn btn-outline-success"
                  onClick={() => handleChoice(choice.nextStep, choice.points)}
                >
                  {choice.text}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="card-footer text-muted">
          Eco Points: {ecoPoints} | Be an Eco Hero and save the planet!
        </div>
      </div>
    </div>
  );
};

export default EcoHeroAdventure;