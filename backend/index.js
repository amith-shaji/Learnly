const express = require('express');
require('dotenv').config();
const multer = require('multer');
const cors = require('cors');
const mongoose = require('mongoose');
const axios = require('axios');
const path = require('path');
const fs = require('fs');
const bodyParser = require("body-parser");
const csv = require("csv-parser");
const FormData = require('form-data');
const { GoogleGenerativeAI } = require("@google/generative-ai");
const querystring = require('querystring');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const mongoURI = process.env.MONGO_URI;
const DQNAgent = require('./dqn');
const { Knowledge } = require('../frontend/my-app/src/Knowledge');
dotenv.config();
if (!mongoURI) {
  console.error("❌ Error: MONGO_URI is not defined in .env");
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 5000;
const API_KEY = 'AIzaSyDeWPzVIs8ZxLwuOLmXHALjqyoC2wgw0pQ'; 
const API_NINJA_KEY = '3Az+9gN016VAK3K+UfBg0g==GD0wbFt1BD9yDcck'; 
const GEMINIAPI_KEY = 'AIzaSyBOO6PZHwYFXHPTxaMIZtR_XVoNWCNmP4s';
const CSE_ID = '624a186bf7df54abf';
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const upload = multer({ storage: multer.memoryStorage() });
const genAI = new GoogleGenerativeAI(GEMINIAPI_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
const dqnAgent = new DQNAgent();
const categories = Object.keys(Knowledge);
const skillLevels = ['Beginner', 'Intermediate', 'Advanced', 'Mastered'];
const levelOrder = {
  'Beginner': 0,
  'Intermediate': 1,
  'Advanced': 2,
  'Mastered': 3
};
let lastState = null;
let lastAction = null;
let currentState = null;

const mapState = (userState) => {
  const levelMap = {
    'Beginner': 0.25,
    'Intermediate': 0.5,
    'Advanced': 0.75,
    'Mastered': 1.0
  };
  
  return [
    levelMap[userState.levels?.Math] || 0,
    levelMap[userState.levels?.Science] || 0,
    levelMap[userState.levels?.Geography] || 0,
    levelMap[userState.levels?.History] || 0,
    levelMap[userState.levels?.['Language Arts']] || 0,
    levelMap[userState.levels?.['Physical Education']] || 0,
    levelMap[userState.levels?.Coding] || 0,
    userState.completed.length / 20, // assuming max 20 modules
    userState.performance / 100,
    ...Object.values(userState.preferences).map(p => p ? 1 : 0)
  ];
};

function getWeightedRandomCategory(levels) {
  if (!levels) return null;
  const weights = Object.entries(levels).map(([cat, lvl]) => {
    return {
      category: cat,
      weight: levelOrder[lvl] + 1
    };
  });
  const totalWeight = weights.reduce((sum, {weight}) => sum + weight, 0);
  let random = Math.random() * totalWeight;
  for (const {category, weight} of weights) {
    if (random < weight) return category;
    random -= weight;
  }
  return weights[0].category;
}

app.post('/recommend', async (req, res) => {
  try {
    const userState = req.body;
    currentState = mapState(userState);

    if (!userState.completed || userState.completed.length === 0) {
      lastState = null;
      lastAction = null;
    }

    const allCompleted = userState.learningPath?.topics?.every(topic => 
      userState.completed?.some(c => c.title === topic.title)
    );

    if (allCompleted || userState.forceNewPath) {
      const oldEpsilon = dqnAgent.epsilon;
      dqnAgent.epsilon = 1.0;
      const action = dqnAgent.recommendAction(currentState);
      const categoryIndex = action % categories.length;
      const levelIndex = Math.floor(action / categories.length) % skillLevels.length;
      dqnAgent.epsilon = oldEpsilon;
      return res.json({
        path: {
          category: categories[categoryIndex],
          level: skillLevels[levelIndex],
          topics: selectModules(categories[categoryIndex], skillLevels[levelIndex])
        }
      });
    }

    if (userState.completed.length < 3 && userState.levels) {
      const selectedCategory = getWeightedRandomCategory(userState.levels);
      const selectedLevel = userState.levels[selectedCategory];
      return res.json({ 
        path: {
          category: selectedCategory,
          level: selectedLevel,
          topics: selectModules(selectedCategory, selectedLevel)
        }
      });
    }

    if (userState.levels) {
      const selectedCategory = getWeightedRandomCategory(userState.levels);
      const categoryIndex = categories.indexOf(selectedCategory);
      for (let i = 0; i < 4; i++) {
        const action = categoryIndex * 4 + i;
        if (!dqnAgent.qTable[currentState]) {
          dqnAgent.qTable[currentState] = Array(28).fill(0);
        }
        dqnAgent.qTable[currentState][action] += 0.3;
      }
    }

    const action = dqnAgent.recommendAction(currentState);
    lastState = currentState;
    lastAction = action;
    const categoryIndex = action % categories.length;
    const levelIndex = Math.floor(action / categories.length) % skillLevels.length;
    const category = categories[categoryIndex];
    const level = skillLevels[levelIndex];
    const userSelectedLevel = userState.levels?.[category];
    const finalLevel = userSelectedLevel && levelOrder[level] < levelOrder[userSelectedLevel] 
      ? userSelectedLevel 
      : level;

    res.json({
      path: {
        category,
        level: finalLevel,
        topics: selectModules(category, finalLevel)
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate recommendation' });
  }
});

app.post('/feedback', async (req, res) => {
  try {
    const { reward, quizScore } = req.body;
    const enhancedReward = quizScore > 70 ? 1.5 : 
                         quizScore > 40 ? 0.5 : 
                         quizScore > 20 ? -0.5 : -1.5;
    if (lastState && lastAction !== null && currentState) {
      dqnAgent.remember(lastState, lastAction, enhancedReward, currentState);
      dqnAgent.trainBatch();
    }
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to process feedback' });
  }
});

function selectModules(category, level) {
  if (!Knowledge[category] || !Knowledge[category][level]) {
    console.warn(`Invalid category/level: ${category}/${level}, using fallback`);
    return Knowledge.Math.Beginner.slice(0, 3);
  }
  
  return Knowledge[category][level].slice(0, 3);
}
app.post('/api/detect', upload.single('image'), async (req, res) => {
    const imageBuffer = req.file.buffer;

    try {
        const formData = new FormData();
        formData.append('image', imageBuffer, { filename: 'image.jpg' });
        const detectionResponse = await axios.post('http://localhost:5001/detect', formData, {
            headers: { ...formData.getHeaders() },
        });
  
        const detectedObjects = detectionResponse.data.objects || [];
        const objectsWithFactsPromises = detectedObjects.map(async (object) => {
            const objectName = object.name;
            const descriptionPrompt = `What is a ${objectName}? Explain it as a general category/class, without mentioning specific species.`;
            const funFactsPrompt = `List five fun and interesting features or facts about ${objectName}s as a whole (common to all species). Provide only the facts without extra phrases.`;
            let descriptionText = 'No description available.';
            let funFactsText = [];
            try {
                const descriptionResult = await model.generateContent(descriptionPrompt);
                const funFactsResult = await model.generateContent(funFactsPrompt);
                descriptionText = descriptionResult.response.text();
                funFactsText = funFactsResult.response.text().split('\n').filter(fact => fact.trim() !== ''); 
            } catch (error) {
                console.error(`Error generating description for ${objectName}:`, error.message);
            }
            return {
                name: objectName,
                description: descriptionText,
                funFacts: funFactsText,
            };
        });

        const objectsWithFacts = await Promise.all(objectsWithFactsPromises);
        res.json({ objects: objectsWithFacts });
    } catch (error) {
        console.error('Error in object detection:', error);
        res.status(500).json({ error: 'Object detection failed' });
    }
});

app.get('/api/videos', async (req, res) => {
    const searchQuery = req.query.q ? `${req.query.q} kindergarten learning videos` : 'kindergarten learning videos';
    try {
        const response = await axios.get(`https://www.googleapis.com/youtube/v3/search`, {
            params: {
                part: 'snippet',
                q: searchQuery,
                type: 'video',
                videoCategoryId: '27', 
                key: API_KEY,
                maxResults: 10
            }
        });
        const videos = response.data.items.map(item => ({
            title: item.snippet.title,
            description: item.snippet.description,
            videoUrl: `https://www.youtube.com/watch?v=${item.id.videoId}`
        }));

        res.json(videos);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching videos' });
    }
});
app.get('/api/blogs', async (req, res) => {
  const searchQuery = req.query.q || 'technology';
  const NEWS_API_URL = 'https://newsapi.org/v2/everything';

  try {
      const response = await axios.get(NEWS_API_URL, {
          params: {
              q: searchQuery,
              apiKey: 'eb176c75e52947e4a01a4dd642c78829',
              pageSize: 10,
          },
      });

      const blogs = response.data.articles.map((article) => ({
          title: article.title,
          snippet: article.description,
          url: article.url,
      }));

      res.json(blogs);
  } catch (error) {
      console.error('Error fetching blogs from NewsAPI:', error.message);
      res.status(500).json({ error: 'Error fetching blogs' });
  }
});

app.post('/generate', async (req, res) => {
    const { prompt } = req.body;
    try {
        const reply = await model.generateContent(prompt);
        text = reply.response.text();
        res.json({ reply:text });
    } catch (error) {
        console.error('Error generating chatbot response:', error.message);
        res.status(500).json({ error: 'Failed to generate chatbot response' });
    }
});
let quizData = [];
  fs.createReadStream("general_knowledge_qa.csv")
    .pipe(csv())
    .on("data", (row) => {
      quizData.push({
        question: row.question,
        answer: row.answer,
        question_type: row.question_type,
        image: row.image || null,
        options: [row.option1, row.option2, row.option3, row.answer].filter(Boolean),
      });
    })
    .on("end", () => {
      console.log("CSV file loaded successfully.");
      quizData.forEach((q) => {
        q.options = q.options.sort(() => Math.random() - 0.5);
      });
    });
  

  app.get("/api/question-types", (req, res) => {
    const questionTypes = [...new Set(quizData.map(q => q.question_type))];
    res.json(questionTypes);
  });
  
  app.get("/api/questions", (req, res) => {
    const { question_type } = req.query;
    const filteredQuestions = quizData.filter(q => q.question_type === question_type);
    res.json(filteredQuestions);
  });
  
  app.use("/images", express.static("images"));
  app.use('/api/auth', authRoutes);

  mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});