import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Alert } from "react-bootstrap";

const Quiz = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [options, setOptions] = useState([]);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [quizType, setQuizType] = useState("");
  const [questionTypes, setQuestionTypes] = useState([]);
  const [loadingOptions, setLoadingOptions] = useState(false);
  const [allowOptionChange, setAllowOptionChange] = useState(true);
  const triviaCategories = {
    "Fun Trivia Questions": [
      { question: "What is the largest planet in our solar system?", answer: "Jupiter" },
      { question: "How many colors are there in a rainbow?", answer: "Seven" },
      { question: "What is the name of the first man to walk on the moon?", answer: "Neil Armstrong" },
      { question: "Which animal is known as the 'King of the Jungle'?", answer: "Lion" },
      { question: "What do bees collect from flowers to make honey?", answer: "Nectar" },
      { question: "What is the tallest mountain in the world?", answer: "Mount Everest" },
      { question: "How many legs does a spider have?", answer: "Eight" },
      { question: "Which planet is known as the Red Planet?", answer: "Mars" },
      { question: "What is the name of the fairy in Peter Pan?", answer: "Tinker Bell" },
      { question: "What type of fish is Nemo in the movie 'Finding Nemo'?", answer: "Clownfish" },
      { question: "How many days are there in a leap year?", answer: "366" },
      { question: "What is the hardest natural substance on Earth?", answer: "Diamond" },
      { question: "How many continents are there in the world?", answer: "Seven" },
      { question: "What is the fastest land animal?", answer: "Cheetah" },
      { question: "Which Disney movie features a talking snowman named Olaf?", answer: "Frozen" },
      { question: "How many bones are there in the human body?", answer: "206" },
      { question: "What is the name of the wizarding school in Harry Potter?", answer: "Hogwarts" },
      { question: "What do you call a baby kangaroo?", answer: "Joey" },
      { question: "Which country is home to the kangaroo?", answer: "Australia" },
      { question: "What is the smallest ocean in the world?", answer: "Arctic Ocean" }
    ],
    "Easy Trivia Questions": [
      { question: "What color are bananas?", answer: "Yellow" },
      { question: "How many wheels does a bicycle have?", answer: "Two" },
      { question: "What do cows give us to drink?", answer: "Milk" },
      { question: "How many days are there in a week?", answer: "Seven" },
      { question: "What is the name of Mickey Mouse’s pet dog?", answer: "Pluto" },
      { question: "How many sides does a triangle have?", answer: "Three" },
      { question: "What do bees make?", answer: "Honey" },
      { question: "What is the name of the planet we live on?", answer: "Earth" },
      { question: "What is the opposite of day?", answer: "Night" },
      { question: "What do chickens lay?", answer: "Eggs" },
      { question: "How many seasons are there in a year?", answer: "Four" },
      { question: "What is the color of the sky on a sunny day?", answer: "Blue" },
      { question: "What is 2 + 2?", answer: "4" },
      { question: "How many legs does a cat have?", answer: "Four" },
      { question: "What is the name of Winnie the Pooh’s donkey friend?", answer: "Eeyore" },
      { question: "Which fruit is known to keep the doctor away if eaten daily?", answer: "Apple" },
      { question: "What is the name of the toy cowboy in Toy Story?", answer: "Woody" },
      { question: "How many fingers are on one hand?", answer: "Five" },
      { question: "Which animal says 'meow'?", answer: "Cat" },
      { question: "What shape is a soccer ball?", answer: "Round" }
    ],
    "Hard Trivia Questions": [
      { question: "What is the smallest country in the world?", answer: "Vatican City" },
      { question: "How many bones are there in a giraffe’s neck?", answer: "Seven" },
      { question: "What is the capital of Canada?", answer: "Ottawa" },
      { question: "How many time zones are there in the world?", answer: "24" },
      { question: "What is the hardest natural substance on Earth?", answer: "Diamond" },
      { question: "What element does 'O' represent on the periodic table?", answer: "Oxygen" },
      { question: "Which ocean is the deepest?", answer: "The Pacific Ocean" },
      { question: "How long does it take for the Earth to orbit the Sun?", answer: "365 days" },
      { question: "What is the longest river in the world?", answer: "The Nile River" },
      { question: "What is the chemical formula for water?", answer: "H2O" },
      { question: "Who wrote the play 'Romeo and Juliet'?", answer: "William Shakespeare" },
      { question: "What is the tallest building in the world?", answer: "Burj Khalifa" },
      { question: "How many hearts does an octopus have?", answer: "Three" },
      { question: "What is the largest organ in the human body?", answer: "Skin" },
      { question: "Which planet is closest to the Sun?", answer: "Mercury" },
      { question: "Who was the first female Prime Minister of the United Kingdom?", answer: "Margaret Thatcher" },
      { question: "How many moons does Mars have?", answer: "Two" },
      { question: "What is the main ingredient in hummus?", answer: "Chickpeas" },
      { question: "What do you call an animal that eats both plants and animals?", answer: "Omnivore" },
      { question: "What is the freezing point of water in Fahrenheit?", answer: "32°F" }
    ],
    "Animal Trivia": [
      { question: "Which animal is known as the 'King of the Jungle'?", answer: "Lion" },
      { question: "What is the fastest land animal?", answer: "Cheetah" },
      { question: "How many legs does a spider have?", answer: "Eight" },
      { question: "What is the only mammal capable of true flight?", answer: "Bat" },
      { question: "What is the largest animal in the world?", answer: "Blue Whale" },
      { question: "Which bird is known for its ability to mimic sounds, including human voices?", answer: "Parrot" },
      { question: "What is the tallest animal in the world?", answer: "Giraffe" },
      { question: "Which animal can live both in water and on land?", answer: "Frog (Amphibian)" },
      { question: "How many humps does a dromedary camel have?", answer: "One" },
      { question: "What type of animal is a Komodo dragon?", answer: "Lizard" },
      { question: "What do you call a group of lions?", answer: "Pride" },
      { question: "Which animal has the longest lifespan?", answer: "Giant Tortoise" },
      { question: "What is the largest species of shark?", answer: "Whale Shark" },
      { question: "Which animal is known for its black and white stripes?", answer: "Zebra" },
      { question: "What do pandas mainly eat?", answer: "Bamboo" },
      { question: "What color is a polar bear’s skin?", answer: "Black" },
      { question: "How many hearts does an octopus have?", answer: "Three" },
      { question: "What is the slowest animal in the world?", answer: "Three-toed Sloth" },
      { question: "Which animal is known to laugh when tickled?", answer: "Rat" },
      { question: "What type of animal is a dolphin?", answer: "Mammal" }
    ],
    "Disney Trivia": [
      { question: "Who is the first Disney princess?", answer: "Snow White" },
      { question: "What is the name of Simba’s father in The Lion King?", answer: "Mufasa" },
      { question: "Which Disney movie features the song 'Let It Go'?", answer: "Frozen" },
      { question: "What is the name of the villain in 101 Dalmatians?", answer: "Cruella de Vil" },
      { question: "Who is the mermaid princess in The Little Mermaid?", answer: "Ariel" },
      { question: "What animal is Dumbo?", answer: "Elephant" },
      { question: "Which Disney movie has a talking snowman named Olaf?", answer: "Frozen" },
      { question: "Who is the cowboy in Toy Story?", answer: "Woody" },
      { question: "Which Disney character says, 'To infinity and beyond'?", answer: "Buzz Lightyear" },
      { question: "Who is the fairy in Peter Pan?", answer: "Tinker Bell" },
      { question: "What kind of animal is Bambi?", answer: "Deer" },
      { question: "Which Disney princess has long, magical hair?", answer: "Rapunzel" },
      { question: "What is the name of the circus elephant who can fly?", answer: "Dumbo" },
      { question: "Which Disney movie tells the story of two sisters, Elsa and Anna?", answer: "Frozen" },
      { question: "What is the name of the villain in Aladdin?", answer: "Jafar" },
      { question: "Who helps Cinderella get to the ball?", answer: "Fairy Godmother" },
      { question: "In which movie would you find the characters Timon and Pumbaa?", answer: "The Lion King" },
      { question: "What color is Genie in Aladdin?", answer: "Blue" },
      { question: "What Disney princess falls into a deep sleep after pricking her finger?", answer: "Aurora (Sleeping Beauty)" },
      { question: "Which Disney movie has a princess named Belle?", answer: "Beauty and the Beast" }
    ],
    "General Knowledge Trivia": [
      { question: "How many continents are there in the world?", answer: "Seven" },
      { question: "What is the capital of France?", answer: "Paris" },
      { question: "How many days are there in a leap year?", answer: "366" },
      { question: "What is the largest mammal in the world?", answer: "Blue Whale" },
      { question: "What do you call a baby dog?", answer: "Puppy" },
      { question: "Which planet is closest to the Sun?", answer: "Mercury" },
      { question: "How many sides does a hexagon have?", answer: "Six" },
      { question: "What is the hardest natural substance on Earth?", answer: "Diamond" },
      { question: "What is the largest organ in the human body?", answer: "Skin" },
      { question: "Which ocean is the largest?", answer: "Pacific Ocean" },
      { question: "What is the longest river in the world?", answer: "Nile River" },
      { question: "Who was the first president of the United States?", answer: "George Washington" },
      { question: "How many colors are there in a rainbow?", answer: "Seven" },
      { question: "What country is known for the Great Wall?", answer: "China" },
      { question: "What is the smallest country in the world?", answer: "Vatican City" },
      { question: "Which country is home to the kangaroo?", answer: "Australia" },
      { question: "How many bones are in the human body?", answer: "206" },
      { question: "Who invented the telephone?", answer: "Alexander Graham Bell" },
      { question: "What do bees make?", answer: "Honey" }
    ],
    "Science Trivia": [
      { question: "What is the force that keeps us on the ground?", answer: "Gravity" },
      { question: "What is the center of an atom called?", answer: "Nucleus" },
      { question: "How many planets are in our solar system?", answer: "Eight" },
      { question: "What gas do plants produce during photosynthesis?", answer: "Oxygen" },
      { question: "What is the hardest substance in the human body?", answer: "Tooth enamel" },
      { question: "What planet is known as the Red Planet?", answer: "Mars" },
      { question: "Which planet is the largest in our solar system?", answer: "Jupiter" },
      { question: "What part of the plant conducts photosynthesis?", answer: "Leaves" },
      { question: "How many teeth does an adult human have?", answer: "32" },
      { question: "What is the boiling point of water?", answer: "100°C (212°F)" },
      { question: "Which planet is famous for its rings?", answer: "Saturn" },
      { question: "What gas do humans need to breathe?", answer: "Oxygen" },
      { question: "What is the closest planet to the Earth?", answer: "Venus" },
      { question: "What is the chemical symbol for water?", answer: "H2O" },
      { question: "Which organ pumps blood around the body?", answer: "The heart" },
      { question: "What type of energy comes from the Sun?", answer: "Solar energy" },
      { question: "Which planet is known for having a ring around it?", answer: "Saturn" },
      { question: "What do you call animals that only eat plants?", answer: "Herbivores" },
      { question: "How many legs does a butterfly have?", answer: "Six" }
    ],
    "Holiday Trivia": [
      { question: "Which holiday is known for pumpkins and trick-or-treating?", answer: "Halloween" },
      { question: "What holiday is celebrated on December 25th?", answer: "Christmas" },
      { question: "Which holiday celebrates love and friendship on February 14th?", answer: "Valentine’s Day" },
      { question: "What do people usually eat on Thanksgiving?", answer: "Turkey" },
      { question: "Which holiday celebrates the start of a new year?", answer: "New Year’s Day" },
      { question: "What do people hunt for on Easter?", answer: "Easter eggs" },
      { question: "What colors are associated with Christmas?", answer: "Red and green" },
      { question: "Which holiday involves wearing green and celebrating Irish culture?", answer: "St. Patrick’s Day" },
      { question: "What do people celebrate on July 4th in the U.S.?", answer: "Independence Day" },
      { question: "Which holiday marks the end of the year?", answer: "New Year’s Eve" },
      { question: "What animal is associated with Easter?", answer: "Bunny" },
      { question: "What does Santa Claus deliver on Christmas Eve?", answer: "Presents" },
      { question: "What is the name of the Jewish holiday that lasts eight nights?", answer: "Hanukkah" },
      { question: "What holiday honors those who have served in the military?", answer: "Veterans Day" },
      { question: "What fruit is associated with Halloween?", answer: "Pumpkin" },
      { question: "What holiday celebrates the end of slavery in the United States?", answer: "Juneteenth" },
      { question: "Which month is associated with Thanksgiving in the U.S.?", answer: "November" },
      { question: "What holiday do people wear costumes?", answer: "Halloween" },
      { question: "What flower is associated with Mother’s Day?", answer: "Carnation" },
      { question: "Which holiday features fireworks in the United States?", answer: "Independence Day" }
    ],
    "Sports Trivia": [
      { question: "How many players are on a soccer team?", answer: "Eleven" },
      { question: "What sport is known as 'America’s pastime'?", answer: "Baseball" },
      { question: "How many points is a touchdown worth in American football?", answer: "Six" },
      { question: "Which sport uses a puck?", answer: "Hockey" },
      { question: "How many bases are there in baseball?", answer: "Four" },
      { question: "Which sport is known for the terms 'love' and 'deuce'?", answer: "Tennis" },
      { question: "What color are the goalposts in American football?", answer: "Yellow" },
      { question: "What is the fastest land animal, often referenced in sports?", answer: "Cheetah" },
      { question: "How many players are there on a basketball team?", answer: "Five" },
      { question: "In which sport can you score a 'home run'?", answer: "Baseball" },
      { question: "Which Olympic sport is played on ice and involves a broom?", answer: "Curling" },
      { question: "What is the diameter of a basketball hoop?", answer: "18 inches" },
      { question: "How many rings are on the Olympic flag?", answer: "Five" },
      { question: "What sport does Lionel Messi play?", answer: "Soccer (Football)" },
      { question: "What is the name of the championship game in American football?", answer: "The Super Bowl" },
      { question: "Which country won the first FIFA World Cup?", answer: "Uruguay" },
      { question: "In which sport can you score a strike?", answer: "Bowling" },
      { question: "How many holes are played in a standard round of golf?", answer: "18" },
      { question: "Which sport is associated with Wimbledon?", answer: "Tennis" },
      { question: "What piece of equipment is used to hit a tennis ball?", answer: "Racket" },
      { question: "Which sport is played with a bat, ball, and wickets?", answer: "Cricket" },
      { question: "What is the name of the international soccer tournament held every four years?", answer: "FIFA World Cup" }
    ],
    "Maths Trivia": [
      { question: "If you have 5 apples and you give 2 to your friend, how many apples do you have left?", answer: "3" },
      { question: "What’s the number of corners on a cube?", answer: "8" },
      { question: "If you see a pattern where each number increases by 2, what’s the next number in 3, 5, 7, ___?", answer: "9" },
      { question: "What shape has 4 equal sides and 4 right angles?", answer: "Square" },
      { question: "How many triangles can you make from 6 squares arranged in a special pattern?", answer: "4" },
      { question: "If you multiply any number by 0, what will the answer be?", answer: "0" },
      { question: "What is the total number of minutes in one hour?", answer: "60" },
      { question: "How many feet are there in 3 yards?", answer: "9" },
      { question: "If a pizza is cut into 8 slices and you eat 3, how many slices are left?", answer: "5" },
      { question: "What comes next in this sequence: 1, 4, 9, 16, ___?", answer: "25" },
      { question: "If a clock shows 12:00, how many degrees is the hour hand from the 12 o’clock mark?", answer: "0" },
      { question: "If you have 4 groups of 3 pencils, how many pencils do you have in total?", answer: "12" },
      { question: "What do we call a shape that has no straight sides and is perfectly round?", answer: "Circle" },
      { question: "How many seconds are there in 2 minutes?", answer: "120" },
      { question: "If a book has 10 chapters and each chapter has 2 pages, how many pages does the book have?", answer: "20" },
      { question: "What do you call a 3-dimensional shape with 6 square faces?", answer: "Cube" },
      { question: "How many lines of symmetry does an equilateral triangle have?", answer: "3" },
      { question: "If you are 6 years old today, how old will you be in 4 years?", answer: "10" },
      { question: "How many sides does a pentagon have?", answer: "5" },
      { question: "How many hours are there in a day?", answer: "24" }
    ],
    

  };

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/question-types")
      .then((response) => {
        setQuestionTypes(response.data);
      })
      .catch((error) => console.error("Error fetching quiz types:", error));
  }, []);

  useEffect(() => {
    if(triviaCategories[quizType]){
      const questionsAndAnswers = triviaCategories[quizType];
      setQuestions(questionsAndAnswers);
    }
    else if (quizType) {
      axios
        .get(`http://localhost:5000/api/questions?question_type=${quizType}`)
        .then((response) => {
          const randomQuestions = response.data
            .sort(() => Math.random() - 0.5)
            .slice(0, 15);
          setQuestions(randomQuestions);
        })
        .catch((error) => console.error("Error fetching quiz data:", error));
    }
  }, [quizType]);

  useEffect(() => {
    if (questions.length > 0) {
      generateOptions();
    }
  }, [currentQuestionIndex, questions]);

  const generateOptions = async () => {
    const currentQuestion = questions[currentQuestionIndex];
    const correctAnswer = currentQuestion.answer;

    setLoadingOptions(true);

    try {
      const prompt = `For the question "${currentQuestion.question}" and the correct answer "${correctAnswer}" generate three one word incorrect options as seperate messages each to be displayed in a quiz avoiding additional phrases and bullets`;
      const response = await axios.post("http://localhost:5000/generate", {
        prompt,
      });

      const incorrectOptions = response.data.reply
        .split("\n")
        .map((option) => option.trim())
        .filter((option) => option.length > 0 && option !== correctAnswer);
      const allOptions = [...incorrectOptions, correctAnswer].sort(
        () => Math.random() - 0.5
      );
      setOptions(allOptions);
    } catch (error) {
      console.error("Error generating options:", error);
      toast.error("Failed to generate options. Please try again.");
      setOptions([correctAnswer]);
    }

    setLoadingOptions(false);
  };

  const handleOptionClick = (option) => {
    if (allowOptionChange) {
      setSelectedOption(option);
    }
  };

  const handleSubmit = async () => {
    if (!selectedOption) {
      toast.error("Please select an answer!");
      return;
    }

    const correctAnswer = questions[currentQuestionIndex].answer;
    if (selectedOption === correctAnswer) {
      setScore(score + 1);
      toast.success("Correct Answer!");
    } else {
      toast.error(`Wrong! Correct answer: "${correctAnswer}".`);
    }
    setAllowOptionChange(false);
    if (currentQuestionIndex === questions.length - 1) {
      setQuizCompleted(true);
    }
  };

  const handleQuizTypeChange = (event) => {
    setQuizType(event.target.value);
    setQuizCompleted(false);
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedOption(null);
    setAllowOptionChange(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
      setAllowOptionChange(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedOption(null);
      setAllowOptionChange(false);
    }
  };

  if (questions.length === 0 && quizType !== "") {
    return (
      <div className="text-center mt-5">
        <div className="spinner-grow text-primary" role="status"></div>
        <p className="mt-3">Loading quiz...</p>
      </div>
    );
  }

  return (
    <div className="container mt-5 content">
      <h1 className="text-center mb-4 text-primary">
        🎯 Quiz for Kids! 🎉
      </h1>

      <div className="mb-3">
        <label htmlFor="quizType" className="form-label fw-bold">
          Select Quiz Type 🧠
        </label>
        <select
          id="quizType"
          className="form-select border border-3 border-primary"
          value={quizType}
          onChange={handleQuizTypeChange}
        >
          <option value="">-- Select a Type --</option>
          {questionTypes.map((type, index) => (
            <option key={index} value={type}>
              {type}
            </option>
          ))}
          <option value="Fun Trivia Questions">Fun Trivia Questions</option>
          <option value="Easy Trivia Questions">Easy Trivia Questions</option>
          <option value="Hard Trivia Questions">Hard Trivia Questions</option>
          <option value="Animal Trivia">Animal Trivia</option>
          <option value="Disney Trivia">Disney Trivia</option>
          <option value="General Knowledge Trivia">General Knowledge Trivia</option>
          <option value="Science Trivia">Science Trivia</option>
          <option value="Maths Trivia">Maths Trivia</option>
          <option value="Holiday Trivia">Holiday Trivia</option>
          <option value="Sports Trivia">Sports Trivia</option>
        </select>
      </div>

      {quizType === "" && (
        <div className="text-center mt-4">
          <p style={{ fontSize: "18px", fontWeight: "bold" }}>
            Choose a quiz category to start the fun! 🌟
          </p>
          <p style={{ fontSize: "14px" }}>
            Pick your favorite category and start answering questions. 💡
          </p>
        </div>
      )}

      {!quizCompleted && quizType !== "" && questions.length > 0 && (
        <div className="card p-4 shadow-lg" style={{ borderRadius: "15px" }}>
          <h3 className="text-primary">
            Question {currentQuestionIndex + 1}/{questions.length}
          </h3>
          <p className="mt-3">{questions[currentQuestionIndex]?.question}</p>
          {questions[currentQuestionIndex]?.image && (
            <div className="text-center my-3">
              <img
                src={`http://localhost:5000/images/${questions[currentQuestionIndex]?.image}`}
                alt="Question"
                className="img-fluid rounded shadow"
                style={{ maxHeight: "300px" }}
              />
            </div>
          )}
          <div className="mt-3">
            {loadingOptions ? (
              <div className="text-center">
                <div className="spinner-border text-warning" role="status"></div>
                <p>Generating options...</p>
              </div>
            ) : (
              options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleOptionClick(option)}
                  className={`btn btn-lg btn-outline-info fw-bold me-2 mb-2 ${
                    selectedOption === option ? "active btn-info text-light" : ""
                  }`}
                  disabled={!allowOptionChange && selectedOption !== option}
                >
                  {option}
                </button>
              ))
            )}
          </div>
          <div className="d-flex justify-content-between mt-4">
            <button
              className="btn btn-secondary btn-lg"
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
            >
              ⬅️ Previous
            </button>
            <button
              className="btn btn-success btn-lg"
              onClick={handleSubmit}
              disabled={!selectedOption}
            >
              ✅ Submit
            </button>
            <button
              className="btn btn-secondary btn-lg"
              onClick={handleNext}
              disabled={currentQuestionIndex === questions.length - 1}
            >
              Next ➡️
            </button>
          </div>
        </div>
      )}
      {quizCompleted && (
        <div className="text-center">
          <h2 className="text-success">🎉 Quiz Completed! 🎊</h2>
          <p>
            Your Score:{" "}
            <strong>
              <span className="text-primary">{score}</span>
            </strong>{" "}
            / {questions.length}
          </p>
          <button
            className="btn btn-primary rounded-circle p-3 shadow-lg"
            onClick={() => {
              setCurrentQuestionIndex(0);
              setScore(0);
              setQuizCompleted(false);
            }}
          >
            🔄 Restart
          </button>
        </div>
      )}

      <ToastContainer />
    </div>
  );
};

export default Quiz;
