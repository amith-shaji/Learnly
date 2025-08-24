import React, { useState } from "react";
import "./Login.css";

const LifeSkillsAcademy = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [badges, setBadges] = useState([]); // Track earned badges

  const storySteps = [
    {
      title: "Welcome to Life Skills Academy!",
      content:
        "Hi there! Are you ready to learn important life skills and earn cool badges? Let's get started!",
      image: "🎓",
      choices: [
        { text: "Yes, let's go!", nextStep: 1 },
        { text: "Not sure...", nextStep: 0 },
      ],
    },
    {
      title: "Time Management Challenge",
      content:
        "You have homework and want to play. What do you do?",
      image: "⏰",
      choices: [
        { text: "Finish homework first", nextStep: 2 },
        { text: "Play first, homework later", nextStep: 3 },
      ],
    },
    {
      title: "Time Master!",
      content:
        "Great choice! Finishing homework first helps you manage your time better. You earned the Time Management Badge! 🕒",
      image: "🕒",
      choices: [{ text: "Next skill!", nextStep: 4 }],
      badge: "Time Management",
    },
    {
      title: "Time Trouble",
      content:
        "Playing first might make you rush through homework later. Try planning your time better next time!",
      image: "⏳",
      choices: [{ text: "I'll try!", nextStep: 4 }],
    },
    {
      title: "Problem-Solving Challenge",
      content:
        "Your toy is broken. What do you do?",
      image: "🧸",
      choices: [
        { text: "Try to fix it myself", nextStep: 5 },
        { text: "Ask for help", nextStep: 6 },
      ],
    },
    {
      title: "Problem Solver!",
      content:
        "Awesome! Trying to fix it yourself shows great problem-solving skills. You earned the Problem-Solving Badge! 🛠️",
      image: "🛠️",
      choices: [{ text: "Next skill!", nextStep: 7 }],
      badge: "Problem Solving",
    },
    {
      title: "Teamwork Wins!",
      content:
        "Asking for help is smart too! Teamwork is an important skill. You earned the Teamwork Badge! 👫",
      image: "👫",
      choices: [{ text: "Next skill!", nextStep: 7 }],
      badge: "Teamwork",
    },
    {
      title: "Communication Challenge",
      content:
        "Your friend is upset. What do you do?",
      image: "😢",
      choices: [
        { text: "Ask them what's wrong", nextStep: 8 },
        { text: "Ignore them", nextStep: 9 },
      ],
    },
    {
      title: "Great Communicator!",
      content:
        "Well done! Talking to your friend shows empathy and good communication skills. You earned the Communication Badge! 🗣️",
      image: "🗣️",
      choices: [{ text: "Next skill!", nextStep: 10 }],
      badge: "Communication",
    },
    {
      title: "Missed Connection",
      content:
        "Ignoring your friend might make them feel worse. Try talking to them next time!",
      image: "😔",
      choices: [{ text: "I'll try!", nextStep: 10 }],
    },
    {
      title: "Responsibility Challenge",
      content:
        "You promised to clean your room. What do you do?",
      image: "🧹",
      choices: [
        { text: "Clean it now", nextStep: 11 },
        { text: "Wait until later", nextStep: 12 },
      ],
    },
    {
      title: "Responsibility Star!",
      content:
        "Fantastic! Keeping your promises shows responsibility. You earned the Responsibility Badge! 🌟",
      image: "🌟",
      choices: [{ text: "Next skill!", nextStep: 13 }],
      badge: "Responsibility",
    },
    {
      title: "Procrastination Problem",
      content:
        "Waiting might make the task harder. Try doing things right away next time!",
      image: "⏳",
      choices: [{ text: "I'll do better!", nextStep: 13 }],
    },
{
    title: "Sharing Challenge",
    content:
      "Your friend wants to play with your favorite toy. What do you do?",
    image: "🧸",
    choices: [
      { text: "Share it with them", nextStep: 14 },
      { text: "Say no, it's mine", nextStep: 15 },
    ],
  },
  {
    title: "Sharing Star!",
    content:
      "That's wonderful! Sharing makes you a great friend. You earned the Sharing Badge! 🤗",
    image: "🤗",
    choices: [{ text: "Next skill!", nextStep: 16 }],
    badge: "Sharing",
  },
  {
    title: "Sharing Struggle",
    content:
      "It's okay to feel protective of your things. Try sharing small things first to practice!",
    image: "😊",
    choices: [{ text: "I'll try!", nextStep: 16 }],
  },
  {
    title: "Caring Challenge",
    content:
      "Your sibling is feeling sick. What do you do?",
    image: "🤒",
    choices: [
      { text: "Get them water and a blanket", nextStep: 17 },
      { text: "Ignore them", nextStep: 18 },
    ],
  },
  {
    title: "Caring Hero!",
    content:
      "That's so kind of you! Caring for others makes the world a better place. You earned the Caring Badge! ❤️",
    image: "❤️",
    choices: [{ text: "Next skill!", nextStep: 19 }],
    badge: "Caring",
  },
  {
    title: "Missed Opportunity to Care",
    content:
      "Helping others when they're sick shows you care. Try being more thoughtful next time!",
    image: "😔",
    choices: [{ text: "I'll do better!", nextStep: 19 }],
  },
  {
    title: "Helping Challenge",
    content:
      "Your mom is carrying heavy groceries. What do you do?",
    image: "🛍️",
    choices: [
      { text: "Offer to help her", nextStep: 20 },
      { text: "Keep playing", nextStep: 21 },
    ],
  },
  {
    title: "Helping Hand!",
    content:
      "Awesome! Helping others makes you a hero. You earned the Helping Badge! 🙌",
    image: "🙌",
    choices: [{ text: "Next skill!", nextStep: 22 }],
    badge: "Helping",
  },
  {
    title: "Missed Chance to Help",
    content:
      "Helping others is a great way to show kindness. Try lending a hand next time!",
    image: "🤲",
    choices: [{ text: "I'll help more!", nextStep: 22 }],
  },
  {
    title: "Empathy Challenge",
    content:
      "Your friend is sad because they lost their pet. What do you do?",
    image: "😢",
    choices: [
      { text: "Comfort them and listen", nextStep: 23 },
      { text: "Tell them to stop crying", nextStep: 24 },
    ],
  },
  {
    title: "Empathy Expert!",
    content:
      "That's so kind! Understanding others' feelings is a superpower. You earned the Empathy Badge! 🤝",
    image: "🤝",
    choices: [{ text: "Next skill!", nextStep: 25 }],
    badge: "Empathy",
  },
  {
    title: "Empathy Missed",
    content:
      "It's important to be kind when someone is sad. Try listening and comforting them next time!",
    image: "😔",
    choices: [{ text: "I'll be kinder!", nextStep: 25 }],
  },
  {
    title: "Teamwork Challenge",
    content:
      "You and your friend are building a tower. What do you do?",
    image: "🏗️",
    choices: [
      { text: "Work together and share ideas", nextStep: 26 },
      { text: "Do it all by myself", nextStep: 27 },
    ],
  },
  {
    title: "Teamwork Champion!",
    content:
      "Great job! Teamwork makes the dream work. You earned the Teamwork Badge! 👫",
    image: "👫",
    choices: [{ text: "Next skill!", nextStep: 28 }],
    badge: "Teamwork",
  },
  {
    title: "Lone Wolf",
    content:
      "Working alone can be hard. Teamwork makes tasks easier and more fun!",
    image: "🐺",
    choices: [{ text: "I'll try teamwork!", nextStep: 28 }],
  },
    {
      title: "The End!",
      content:
        badges.length >= 4
          ? "Congratulations! You've mastered all the skills and earned all the badges! 🎉"
          : "You earned some badges, but there's more to learn. Keep practicing your life skills!",
      image: badges.length >= 4 ? "🏆" : "🎓",
      choices: [{ text: "Play Again!", nextStep: 0 }],
    },
  ];

  const handleChoice = (nextStep, badge) => {
    if (badge && !badges.includes(badge)) {
      setBadges([...badges, badge]); // Add badge if earned
    }
    setCurrentStep(nextStep); // Move to the next step
  };

  return (
    <div className="container mt-5 content">
      <div className="card text-center">
        <div className="card-header bg-primary text-white">
          <h1>Life Skills Academy</h1>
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
                  className="btn btn-outline-primary"
                  onClick={() => handleChoice(choice.nextStep, storySteps[currentStep].badge)}
                >
                  {choice.text}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="card-footer text-muted">
          Earned Badges: {badges.length > 0 ? badges.join(", ") : "None yet!"}
        </div>
      </div>
    </div>
  );
};

export default LifeSkillsAcademy;