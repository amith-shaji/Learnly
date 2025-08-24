import React, { useState } from "react";
import './Login.css';
const HealthHygiene = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const storySteps = [
    {
      title: "Welcome to the Health and Hygiene Adventure!",
      content: "Hi there! Let's learn how to stay healthy and clean. Are you ready?",
      image: "👋",
      choices: [
        { text: "Yes, let's go!", nextStep: 1 },
        { text: "Not yet...", nextStep: 0 },
      ],
    },
    {
      title: "Brushing Your Teeth",
      content: "Did you know you should brush your teeth twice a day? It keeps your teeth strong and prevents cavities!",
      image: "🦷",
      choices: [
        { text: "I brush my teeth every day!", nextStep: 2 },
        { text: "I forget sometimes...", nextStep: 3 },
      ],
    },
    {
      title: "Great Job!",
      content: "That's awesome! Keep brushing your teeth every morning and night.",
      image: "🌟",
      choices: [{ text: "What's next?", nextStep: 4 }],
    },
    {
      title: "Don't Worry!",
      content: "It's okay to forget sometimes. Try setting a reminder or brushing with a family member to make it a habit!",
      image: "⏰",
      choices: [{ text: "I'll try that!", nextStep: 4 }],
    },
    {
      title: "Washing Your Hands",
      content: "Washing your hands is super important! It helps keep germs away. When should you wash your hands?",
      image: "🧼",
      choices: [
        { text: "Before eating", nextStep: 5 },
        { text: "After playing outside", nextStep: 5 },
        { text: "Both!", nextStep: 6 },
      ],
    },
    {
      title: "Good Start!",
      content: "That's a good habit! Remember to wash your hands with soap and water for at least 20 seconds.",
      image: "👍",
      choices: [{ text: "Got it!", nextStep: 7 }],
    },
    {
      title: "You're a Pro!",
      content: "You know it! Washing your hands before eating and after playing outside keeps you healthy.",
      image: "🎉",
      choices: [{ text: "What else can I do?", nextStep: 7 }],
    },
    {
      title: "Eating Healthy Foods",
      content: "Eating fruits and vegetables helps your body grow strong and fight off germs. What's your favorite fruit?",
      image: "🍎",
      choices: [
        { text: "Apples!", nextStep: 8 },
        { text: "Bananas!", nextStep: 8 },
        { text: "Carrots!", nextStep: 8 },
      ],
    },
    {
      title: "Yum!",
      content: "Great choice! Eating a variety of fruits and vegetables keeps you healthy and strong.",
      image: "🍌🥕",
      choices: [{ text: "Thanks for the tips!", nextStep: 9 }],
    },
    {
      title: "Drinking Water",
      content: "Drinking enough water every day keeps your body hydrated and helps you stay active. How much water do you drink?",
      image: "💧",
      choices: [
        { text: "I drink lots of water!", nextStep: 10 },
        { text: "I forget to drink water...", nextStep: 11 },
      ],
    },
    {
      title: "Awesome!",
      content: "That's great! Keep drinking water throughout the day to stay healthy.",
      image: "🚰",
      choices: [{ text: "What's next?", nextStep: 12 }],
    },
    {
      title: "Stay Hydrated!",
      content: "Try carrying a water bottle with you to remind yourself to drink water regularly.",
      image: "🥤",
      choices: [{ text: "I'll do that!", nextStep: 12 }],
    },
    {
      title: "Getting Enough Sleep",
      content: "Sleep is super important for your health! Kids need about 8-10 hours of sleep every night. Do you get enough sleep?",
      image: "😴",
      choices: [
        { text: "Yes, I sleep well!", nextStep: 13 },
        { text: "I stay up late sometimes...", nextStep: 14 },
      ],
    },
    {
      title: "Well Done!",
      content: "That's fantastic! A good night's sleep helps you grow and stay energized.",
      image: "🌙",
      choices: [{ text: "What's next?", nextStep: 15 }],
    },
    {
      title: "Sleep Tips",
      content: "Try going to bed at the same time every night and avoid screens before bedtime for better sleep.",
      image: "🛌",
      choices: [{ text: "I'll try that!", nextStep: 15 }],
    },
    {
      title: "Exercise Daily",
      content: "Exercise keeps your body strong and healthy. What's your favorite way to stay active?",
      image: "🏃‍♂️",
      choices: [
        { text: "Playing outside!", nextStep: 16 },
        { text: "Dancing!", nextStep: 16 },
        { text: "Sports!", nextStep: 16 },
      ],
    },
    {
      title: "Keep Moving!",
      content: "That's awesome! Staying active every day helps your body and mind stay healthy.",
      image: "💪",
      choices: [{ text: "What's next?", nextStep: 17 }],
    },
    {
      title: "Cover Your Mouth",
      content: "When you cough or sneeze, always cover your mouth with a tissue or your elbow to stop germs from spreading.",
      image: "🤧",
      choices: [
        { text: "I always do that!", nextStep: 18 },
        { text: "I forget sometimes...", nextStep: 19 },
      ],
    },
    {
      title: "Great Habit!",
      content: "That's wonderful! Covering your mouth helps keep everyone around you healthy too.",
      image: "🙌",
      choices: [{ text: "What's next?", nextStep: 20 }],
    },
    {
      title: "Be Mindful!",
      content: "Try to remember to cover your mouth every time you cough or sneeze. It's a small habit that makes a big difference!",
      image: "🤔",
      choices: [{ text: "I'll remember!", nextStep: 20 }],
    },
    {
      title: "Bathing Regularly",
      content: "Taking a bath or shower every day keeps your skin clean and fresh. Do you bathe every day?",
      image: "🚿",
      choices: [
        { text: "Yes, I do!", nextStep: 21 },
        { text: "Sometimes I skip...", nextStep: 22 },
      ],
    },
    {
      title: "Awesome!",
      content: "That's great! Bathing every day helps you stay clean and smell good.",
      image: "🧽",
      choices: [{ text: "What's next?", nextStep: 23 }],
    },
    {
      title: "Stay Clean!",
      content: "Try to make bathing a fun part of your daily routine. You can even sing a song while you shower!",
      image: "🎤",
      choices: [{ text: "That sounds fun!", nextStep: 23 }],
    },
    {
      title: "Wearing Clean Clothes",
      content: "Wearing clean clothes every day is important for staying fresh and healthy. Do you change your clothes daily?",
      image: "👕",
      choices: [
        { text: "Yes, I do!", nextStep: 24 },
        { text: "Sometimes I forget...", nextStep: 25 },
      ],
    },
    {
      title: "Well Done!",
      content: "That's fantastic! Wearing clean clothes helps you feel good and look great.",
      image: "👖",
      choices: [{ text: "What's next?", nextStep: 26 }],
    },
    {
      title: "Stay Fresh!",
      content: "Try to pick out your clothes the night before to make it easier to remember to change every day.",
      image: "👗",
      choices: [{ text: "I'll try that!", nextStep: 26 }],
    },
    // Continuing from step 26...
{
    title: "Trimming Nails",
    content: "Keeping your nails trimmed and clean stops dirt and germs from hiding under them. Do you trim your nails regularly?",
    image: "💅",
    choices: [
      { text: "Yes, I do!", nextStep: 27 },
      { text: "I forget sometimes...", nextStep: 28 },
    ],
  },
  {
    title: "Nice Work!",
    content: "Clean nails look great and keep you healthy! Keep trimming them every week.",
    image: "✨",
    choices: [{ text: "Next tip!", nextStep: 29 }],
  },
  {
    title: "Nail Care Tip",
    content: "Ask a grown-up to help you trim your nails every week. Sing a song while doing it to make it fun!",
    image: "✂️",
    choices: [{ text: "I’ll try that!", nextStep: 29 }],
  },
  {
    title: "Wearing Sunscreen",
    content: "When playing outside, always wear sunscreen to protect your skin from the sun. Do you use sunscreen?",
    image: "🌞",
    choices: [
      { text: "Yes, I do!", nextStep: 30 },
      { text: "Only sometimes...", nextStep: 31 },
    ],
  },
  {
    title: "Sun Safety Pro!",
    content: "Awesome! Sunscreen keeps your skin safe from burns. Reapply it every 2 hours!",
    image: "🧴",
    choices: [{ text: "What’s next?", nextStep: 32 }],
  },
  {
    title: "Stay Protected!",
    content: "If you forget sunscreen, try keeping a small bottle in your backpack. Ask a grown-up to remind you!",
    image: "🎒",
    choices: [{ text: "Good idea!", nextStep: 32 }],
  },
  {
    title: "Cleaning Your Room",
    content: "A clean room keeps germs away and makes you feel happy. Do you tidy up your room?",
    image: "🧹",
    choices: [
      { text: "Yes, I do!", nextStep: 33 },
      { text: "It’s hard...", nextStep: 34 },
    ],
  },
  {
    title: "Tidy Champion!",
    content: "Wow, you’re amazing! A clean room helps you find your toys and books easily!",
    image: "🏆",
    choices: [{ text: "Next habit!", nextStep: 35 }],
  },
  {
    title: "Tidying Tips",
    content: "Try cleaning for 10 minutes every day. Play music and dance while you tidy up!",
    image: "🕺",
    choices: [{ text: "Sounds fun!", nextStep: 35 }],
  },
  {
    title: "Sharing is Caring?",
    content: "Sharing toys is nice, but never share things like hats, combs, or water bottles. Germs can spread that way!",
    image: "🚫",
    choices: [
      { text: "I’ll remember!", nextStep: 36 },
      { text: "Why not?", nextStep: 37 },
    ],
  },
  {
    title: "Smart Sharer!",
    content: "Great! Sharing smiles is always safe, but keep personal items like towels to yourself.",
    image: "😊",
    choices: [{ text: "Next lesson!", nextStep: 38 }],
  },
  {
    title: "Germs Love Sharing",
    content: "Germs can hide on things like hats or combs. Always use your own to stay healthy!",
    image: "🦠",
    choices: [{ text: "Got it!", nextStep: 38 }],
  },
  {
    title: "Visiting the Doctor",
    content: "Going to the doctor helps you stay strong. Do you go for check-ups even when you’re not sick?",
    image: "👩⚕️",
    choices: [
      { text: "Yes!", nextStep: 39 },
      { text: "Only when I’m sick...", nextStep: 40 },
    ],
  },
  {
    title: "Health Hero!",
    content: "That’s smart! Regular check-ups help the doctor make sure you’re growing healthy!",
    image: "🦸♂️",
    choices: [{ text: "Final tips!", nextStep: 41 }],
  },
  {
    title: "Check-Ups Matter",
    content: "Even if you feel fine, check-ups catch small problems early. Ask your family to schedule one!",
    image: "📅",
    choices: [{ text: "I’ll ask!", nextStep: 41 }],
  },
  {
    title: "Protecting Nature",
    content: "Nature gives us clean air, water, and food. Do you help protect the environment?",
    image: "🌳",
    choices: [
      { text: "Yes, I do!", nextStep: 42 },
      { text: "How can I help?", nextStep: 43 },
    ],
  },
  {
    title: "Eco Hero!",
    content: "That’s amazing! Keep planting trees, recycling, and saving water to protect our planet.",
    image: "🌍",
    choices: [{ text: "Next tip!", nextStep: 44 }],
  },
  {
    title: "Be an Earth Helper",
    content: "You can help by not littering, using less plastic, and turning off lights when not needed. Every small action counts!",
    image: "♻️",
    choices: [{ text: "I’ll start today!", nextStep: 44 }],
  },
  {
    title: "No Littering!",
    content: "Always throw trash in the bin. Littering hurts animals and makes the environment dirty. Do you throw trash properly?",
    image: "🗑️",
    choices: [
      { text: "Yes, I do!", nextStep: 45 },
      { text: "Sometimes I forget...", nextStep: 46 },
    ],
  },
  {
    title: "Clean Champ!",
    content: "Great job! Keeping our surroundings clean makes the Earth a happier place.",
    image: "🏅",
    choices: [{ text: "Next lesson!", nextStep: 47 }],
  },
  {
    title: "Be a Role Model",
    content: "If you see someone littering, remind them to use the bin. You can be a hero for the environment!",
    image: "🦸‍♀️",
    choices: [{ text: "I’ll try that!", nextStep: 47 }],
  },
  {
    title: "Spending Time with Family",
    content: "Spending time with family makes you happy and strengthens your bond. Do you play or talk with your family every day?",
    image: "👨‍👩‍👧‍👦",
    choices: [
      { text: "Yes, I do!", nextStep: 48 },
      { text: "I’m busy with screens...", nextStep: 49 },
    ],
  },
  {
    title: "Family Time Pro!",
    content: "That’s wonderful! Playing, talking, or eating together creates beautiful memories.",
    image: "❤️",
    choices: [{ text: "Next habit!", nextStep: 50 }],
  },
  {
    title: "Less Screens, More Family",
    content: "Try to spend less time on phones or tablets and more time with your family. Play a game or tell stories together!",
    image: "📵",
    choices: [{ text: "Sounds fun!", nextStep: 50 }],
  },
  {
    title: "Healthy Sleep Habits",
    content: "Sleeping well helps you grow and stay healthy.Sleep and WakeUp Early. Do you avoid screens before bedtime?",
    image: "🛌",
    choices: [
      { text: "Yes, I do!", nextStep: 51 },
      { text: "I watch videos before bed...", nextStep: 52 },
    ],
  },
  {
    title: "Sleep Superstar!",
    content: "That’s great! Avoiding screens before bed helps you sleep better and wake up refreshed.",
    image: "🌙",
    choices: [{ text: "Final tips!", nextStep: 53 }],
  },
  {
    title: "Screen-Free Bedtime",
    content: "Try reading a book or listening to soft music before bed instead of watching screens. It helps you relax!",
    image: "📚",
    choices: [{ text: "I’ll try that!", nextStep: 53 }],
  },
    {
      title: "The End!",
      content: "You've learned so much about health and hygiene! Keep practicing these habits every day.",
      image: "🎓",
      choices: [{ text: "Play again!", nextStep: 0 }],
    },
  ];

  const handleChoice = (nextStep) => {
    setCurrentStep(nextStep);
  };

  return (
    <div className="container mt-5 content">
      <div className="card text-center">
        <div className="card-header bg-success text-white">
          <h1>Health and Hygiene Adventure</h1>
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
                  onClick={() => handleChoice(choice.nextStep)}
                >
                  {choice.text}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="card-footer text-muted">
          Teaching kids about health and hygiene made fun!
        </div>
      </div>
    </div>
  );
};

export default HealthHygiene;