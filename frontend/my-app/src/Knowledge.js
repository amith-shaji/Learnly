const Knowledge = {
  Math: {
    Beginner: [
      {
        title: 'Basic Arithmetic',
        topics: ['Addition', 'Subtraction', 'Counting'],
        resources: [
          { type: 'video', title: 'Introduction', content: 'https://youtu.be/i-ojOPOODO0?si=TVsCP8Zoz4mGgFYs' },
          { type: 'game', title: 'Subtraction Challenge', content: 'math_game1.html' },
          { type: 'activity', title: 'Number Line Fun', content: 'Use a number line to add and subtract small numbers.' },
          { type: 'experiment', title: 'Counting with Objects', content: 'Use physical objects to practice counting.' },
          { 
            type: 'britannica', 
            title: 'Counting Resources', 
            content: [
              'https://kids.britannica.com/students/article/arithmetic/272946'
            ]
          }
        ],
        quiz: [
          { question: 'What is 5 + 3?', options: ['7', '8', '9'], correct: 1 },
          { question: 'What is 10 - 4?', options: ['5', '6', '7'], correct: 1 },
          { question: 'If you have 2 apples and get 3 more, how many do you have?', options: ['4', '5', '6'], correct: 1 },
          { question: 'Which is the smallest number?', options: ['8', '3', '5'], correct: 1 },
          { question: 'Complete the pattern: 2, 4, __', options: ['5', '6', '7'], correct: 1 }
        ]
      },
      {
        title: 'Shapes and Patterns',
        topics: ['Circles', 'Squares', 'Triangles', 'Identifying patterns'],
        resources: [
          { type: 'video', title: 'Identifying Basic Shapes', content: 'https://youtu.be/8a4sYTueSJE?si=nMRrvVxtkgcnqBjq' },
          { type: 'game', title: 'Shape Matching Game', content: 'math_shapes_game.html' },
          { type: 'activity', title: 'Draw Shapes', content: 'Draw and color different shapes.' },
          { type: 'experiment', title: 'Pattern Building', content: 'Use blocks to build simple patterns.' },
          { 
            type: 'britannica', 
            title: 'Geometry Resources', 
            content: [
              'https://kids.britannica.com/kids/article/geometry/353174'
            ]
          }
        ],
        quiz: [
          { question: 'How many sides does a triangle have?', options: ['3', '4', '5'], correct: 0 },
          { question: 'What shape is a ball?', options: ['Square', 'Circle', 'Triangle'], correct: 1 },
          { question: 'Which shape has 4 equal sides?', options: ['Rectangle', 'Square', 'Triangle'], correct: 1 },
          { question: 'Complete the pattern: ▲, ▲▲, ▲▲▲, ___', options: ['▲▲', '▲▲▲▲', '▲'], correct: 1 },
          { question: 'How many corners does a rectangle have?', options: ['3', '4', '5'], correct: 1 }
        ]
      }
    ],
    Intermediate: [
      {
        title: 'Multiplication & Division',
        topics: ['Times Tables', 'Long Division', 'Fractions'],
        resources: [
          { type: 'video', title: 'Multiplication Basics', content: 'https://youtu.be/D684OapsF_A?si=XLi22QTJMK9bwmT2' },
          { type: 'game', title: 'Division Quest', content: 'math_game2.html' },
          { type: 'activity', title: 'Multiplication Flashcards', content: 'Practice times tables using flashcards.' },
          { type: 'experiment', title: 'Dividing Equally', content: 'Divide objects into equal groups.' },
          { 
            type: 'britannica', 
            title: 'Arithmetic Resources', 
            content: [
              'https://kids.britannica.com/students/article/arithmetic/272946'
            ]
          }
        ],
        quiz: [
          { question: 'What is 6 × 7?', options: ['42', '36', '49'], correct: 0 },
          { question: 'What is 48 ÷ 6?', options: ['6', '7', '8'], correct: 2 },
          { question: 'Which is a factor of 24?', options: ['5', '7', '8'], correct: 2 },
          { question: 'If 3 × ___ = 27, what is missing?', options: ['6', '9', '8'], correct: 1 },
          { question: 'What is 144 ÷ 12?', options: ['10', '11', '12'], correct: 2 }
        ]
      }
    ],
    Advanced: [
      {
        title: 'Algebraic Thinking',
        topics: ['Basic Equations', 'Variables'],
        resources: [
          { type: 'video', title: 'Introduction to Algebra', content: 'https://youtu.be/I1JTiWmPHFM?si=bKqtLlKoXZ2hi7cO' },
          { type: 'game', title: 'Solve the Equation', content: 'math_algebra_game.html' },
          { type: 'activity', title: 'Create Equations', content: 'Create and solve simple algebraic equations.' },
          { type: 'experiment', title: 'Balance Equations', content: 'Use balances to understand equations.' },
          { 
            type: 'britannica', 
            title: 'Algebra Resources', 
            content: [
              'https://kids.britannica.com/kids/article/algebra/352730',
            ]
          }
        ],
        quiz: [
          { question: 'If x + 5 = 10, what is x?', options: ['5', '10', '15'], correct: 0 },
          { question: 'What is a variable?', options: ['A number', 'A letter representing a number', 'A shape'], correct: 1 },
          { question: 'Solve: 2x = 16', options: ['6', '8', '10'], correct: 1 },
          { question: 'Which is an equation?', options: ['5 + 3', 'x + 5 = 8', '7 × 2'], correct: 1 },
          { question: 'If y - 3 = 7, then y = ?', options: ['4', '10', '21'], correct: 1 }
        ]
      }
    ],
    Mastered: [
      {
        title: 'Advanced Geometry',
        topics: ['Area', 'Volume', 'Pythagorean Theorem'],
        resources: [
          { type: 'video', title: 'Understanding Area and Volume', content: 'https://youtu.be/DUGkQMLowXA?si=8iLuTlS08sPti0Xx' },
          { type: 'game', title: 'Geometry Challenge', content: 'math_geometry_game.html' },
          { type: 'activity', title: 'Calculate Area and Volume', content: 'Calculate the area and volume of various shapes.' },
          { type: 'experiment', title: 'Construct Geometric Shapes', content: 'Construct 3D shapes and calculate their properties.' },
          { 
            type: 'britannica', 
            title: 'Advanced Geometry Resources', 
            content: [
              'https://www.britannica.com/science/Pythagorean-theorem'
            ]
          }
        ],
        quiz: [
          { question: 'Area of rectangle (5×3)?', options: ['15', '8', '25'], correct: 0 },
          { question: 'Pythagorean theorem?', options: ['a + b = c', 'a² + b² = c²', 'a - b = c'], correct: 1 },
          { question: 'Volume of cube (side=2)?', options: ['4', '6', '8'], correct: 2 },
          { question: 'How many degrees in a triangle?', options: ['90', '180', '360'], correct: 1 },
          { question: 'Circumference formula?', options: ['πd', 'πr', 'πr³'], correct: 0 }
        ]
      }
    ]
  },
  Science: {
    Beginner: [
      {
        title: 'Basic Biology',
        topics: ['Plants', 'Animals', 'Cells'],
        resources: [
          { type: 'video', title: 'Parts of a Plant', content: 'https://youtu.be/me-MbPNwIPk?si=B7K6fkvV3-COZIg9' },
          { type: 'experiment', title: 'Microscope Basics', content: 'science_exp1.html' },
          { type: 'activity', title: 'Plant Growth Observation', content: 'Observe and document the growth of a plant.' },
          { type: 'game', title: 'Animal Habitats', content: 'science_animals_game.html' },
          { 
            type: 'britannica', 
            title: 'Biology Resources', 
            content: [
              'https://kids.britannica.com/kids/article/biology/352855#:~:text=Biology%20is%20the%20study%20of,algae%2C%20bacteria%2C%20and%20viruses.',
              'https://kids.britannica.com/kids/article/cell/352933'
            ]
          }
        ],
        quiz: [
          { question: 'Plants need?', options: ['Water', 'Sunlight', 'Both'], correct: 2 },
          { question: 'Basic unit of life?', options: ['Cell', 'Atom', 'Molecule'], correct: 0 },
          { question: 'Which is NOT an animal?', options: ['Dog', 'Tree', 'Cat'], correct: 1 },
          { question: 'Bees collect?', options: ['Water', 'Pollen', 'Soil'], correct: 1 },
          { question: 'Plant food-making part?', options: ['Root', 'Leaf', 'Flower'], correct: 1 }
        ]
      }
    ],
    Intermediate: [
      {
        title: 'Chemistry Basics',
        topics: ['Elements', 'Compounds', 'Mixtures'],
        resources: [
          { type: 'video', title: 'Introduction to Chemistry', content: 'https://youtu.be/BnQnXN0y8P0?si=U-VVCPmhS4vTq3LG' },
          { type: 'experiment', title: 'Mixing Solutions', content: 'Experiment with mixing different solutions.' },
          { type: 'activity', title: 'Building Molecules', content: 'Use models to build simple molecules.' },
          { type: 'game', title: 'Periodic Table Game', content: 'science_elements_game.html' },
          { 
            type: 'britannica', 
            title: 'Chemistry Resources', 
            content: [
              'https://kids.britannica.com/kids/article/chemistry/352943',
              'https://kids.britannica.com/kids/article/periodic-table/600334'
            ]
          }
        ],
        quiz: [
          { question: 'H₂O is?', options: ['Gold', 'Water', 'Salt'], correct: 1 },
          { question: 'Which is an element?', options: ['Water', 'Oxygen', 'Sugar'], correct: 1 },
          { question: 'CO₂ is?', options: ['Water', 'Carbon dioxide', 'Oxygen'], correct: 1 },
          { question: 'What freezes at 0°C?', options: ['Alcohol', 'Water', 'Oil'], correct: 1 },
          { question: 'pH of pure water?', options: ['0', '7', '14'], correct: 1 }
        ]
      }
    ],
    Advanced: [
      {
        title: 'Physics Fundamentals',
        topics: ['Force', 'Motion', 'Energy'],
        resources: [
          { type: 'video', title: 'Understanding Force and Motion', content: 'https://youtu.be/BnQnXN0y8P0?si=sQmOJOzZcrL2NzM5' },
          { type: 'experiment', title: 'Investigating Motion', content: 'Conduct experiments to understand motion.' },
          { type: 'activity', title: 'Energy Transformation', content: 'Explore how energy transforms from one form to another.' },
          { type: 'game', title: 'Energy Game', content: 'science_energy_game.html' },
          { 
            type: 'britannica', 
            title: 'Physics Resources', 
            content: [
              'https://kids.britannica.com/kids/article/physics/390908',
              'https://kids.britannica.com/kids/article/energy/353100'
            ]
          }
        ],
        quiz: [
          { question: 'Force is?', options: ['Energy', 'Push/pull', 'Motion'], correct: 1 },
          { question: 'Kinetic energy is?', options: ['Motion', 'Stored', 'Heat'], correct: 0 },
          { question: 'Unit of force?', options: ['Watt', 'Newton', 'Joule'], correct: 1 },
          { question: 'What falls faster?', options: ['Feather', 'Hammer', 'Same in vacuum'], correct: 2 },
          { question: 'Light speed?', options: ['300 m/s', '300,000 m/s', '300,000 km/s'], correct: 2 }
        ]
      }
    ],
    Mastered: [
      {
        title: 'Advanced Biology',
        topics: ['Genetics', 'Evolution', 'Ecosystems'],
        resources: [
          { type: 'video', title: 'Introduction to Genetics', content: 'https://youtu.be/EQxtHL4Y1rw?si=e0pYyQbLhkBDx1Tq' },
          { type: 'experiment', title: 'DNA Extraction', content: 'Extract DNA from fruits.' },
          { type: 'activity', title: 'Build an Ecosystem Model', content: 'Create a model of a simple ecosystem.' },
          { type: 'game', title: 'Evolution Game', content: 'science_evolution_game.html' },
          { 
            type: 'britannica', 
            title: 'Advanced Biology Resources', 
            content: [
              'https://kids.britannica.com/kids/article/genetics/353170',
              'https://kids.britannica.com/kids/article/evolution/353115'
            ]
          }
        ],
        quiz: [
          { question: 'DNA contains?', options: ['Proteins', 'Genetic code', 'Energy'], correct: 1 },
          { question: 'Evolution means?', options: ['Change over time', 'Fast growth', 'Cell division'], correct: 0 },
          { question: 'Photosynthesis needs?', options: ['Water+CO₂', 'Oxygen', 'Minerals'], correct: 0 },
          { question: 'Mitochondria are?', options: ['Cell engines', 'Waste', 'Protection'], correct: 0 },
          { question: 'Human chromosomes?', options: ['23 pairs', '10 pairs', '50 pairs'], correct: 0 }
        ]
      }
    ]
  },
  Geography: {
    Beginner: [
      {
        title: 'Continents and Oceans',
        topics: ['Identifying continents', 'Major oceans'],
        resources: [
          { type: 'video', title: 'World Continents', content: 'https://youtu.be/UxUPAKyNmjI?si=xwLUW6PQJTCckBQF' },
          { type: 'game', title: 'Ocean Explorer', content: 'geo_oceans_game.html' },
          { type: 'activity', title: 'Map Drawing', content: 'Draw and label the continents and oceans.' },
          { type: 'experiment', title: 'Globe Exploration', content: 'Use a globe to identify different geographical features.' },
          { 
            type: 'britannica', 
            title: 'Geography Resources', 
            content: [
              'https://kids.britannica.com/kids/article/continent/352997',
              'https://kids.britannica.com/kids/article/ocean/346185'
            ]
          }
        ],
        quiz: [
          { question: 'How many continents?', options: ['5', '7', '9'], correct: 1 },
          { question: 'Largest ocean?', options: ['Atlantic', 'Indian', 'Pacific'], correct: 2 },
          { question: 'Which is NOT a continent?', options: ['Africa', 'Asia', 'Arctic'], correct: 2 },
          { question: 'Country shaped like boot?', options: ['France', 'Italy', 'Spain'], correct: 1 },
          { question: 'Capital of France?', options: ['London', 'Paris', 'Berlin'], correct: 1 }
        ]
      }
    ],
    Intermediate: [
      {
        title: 'Countries and Capitals',
        topics: ['Major countries', 'Capital cities'],
        resources: [
          { type: 'video', title: 'World Countries', content: 'https://youtu.be/21N-jGPfdCY?si=MccTE1Zl94sGwAGt' },
          { type: 'game', title: 'Capital City Quiz', content: 'geo_capitals_game.html' },
          { type: 'activity', title: 'Country Flags', content: 'Identify and draw flags of different countries.' },
          { type: 'experiment', title: 'Map Puzzle', content: 'Assemble a map puzzle of a continent.' },
          { 
            type: 'britannica', 
            title: 'Countries Resources', 
            content: [
              'https://kids.britannica.com/kids/article/country/391002',
            ]
          }
        ],
        quiz: [
          { question: 'Capital of Japan?', options: ['Beijing', 'Seoul', 'Tokyo'], correct: 2 },
          { question: 'Country with kangaroos?', options: ['New Zealand', 'Australia', 'South Africa'], correct: 1 },
          { question: 'Capital of Canada?', options: ['Toronto', 'Ottawa', 'Vancouver'], correct: 1 },
          { question: 'Largest country?', options: ['China', 'Russia', 'USA'], correct: 1 },
          { question: 'Capital of Brazil?', options: ['Rio', 'Brasília', 'São Paulo'], correct: 1 }
        ]
      }
    ],
    Advanced: [
      {
        title: 'Physical Geography',
        topics: ['Mountains', 'Rivers', 'Deserts'],
        resources: [
          { type: 'video', title: 'Landforms of the World', content: 'https://youtu.be/vlVVaZhRAEA?si=F9Rc-GYtMsfOITq0' },
          { type: 'game', title: 'Landform Challenge', content: 'geo_landforms_game.html' },
          { type: 'activity', title: 'Create a Landform Model', content: 'Build a model of a mountain or river system.' },
          { type: 'experiment', title: 'Weather Patterns', content: 'Observe and record local weather patterns.' },
          { 
            type: 'britannica', 
            title: 'Physical Geography Resources', 
            content: [
              'https://kids.britannica.com/kids/article/geography/353172',
              'https://kids.britannica.com/kids/article/mountain/346179'
            ]
          }
        ],
        quiz: [
          { question: 'Longest river?', options: ['Amazon', 'Nile', 'Mississippi'], correct: 1 },
          { question: 'Deserts are?', options: ['Cold', 'Dry', 'Wet'], correct: 1 },
          { question: 'Tallest mountain?', options: ['K2', 'Everest', 'Kilimanjaro'], correct: 1 },
          { question: 'Ring of Fire has?', options: ['Volcanoes', 'Tornadoes', 'Hurricanes'], correct: 0 },
          { question: 'Water cycle includes?', options: ['Evaporation', 'Photosynthesis', 'Digestion'], correct: 0 }
        ]
      }
    ],
    Mastered: [
      {
        title: 'Human Geography',
        topics: ['Population', 'Culture', 'Urbanization'],
        resources: [
          { type: 'video', title: 'Understanding Human Geography', content: 'https://youtu.be/4y2nndDs8m4?si=Id1lxYZtwP-4zqB5' },
          { type: 'game', title: 'Cultural Diversity Game', content: 'geo_culture_game.html' },
          { type: 'activity', title: 'Research a Culture', content: 'Research and present on a different culture.' },
          { type: 'experiment', title: 'Urban Planning', content: 'Design a model of a sustainable city.' },
          { 
            type: 'britannica', 
            title: 'Human Geography Resources', 
            content: [
              'hhttps://kids.britannica.com/kids/article/geography/353172',
              'https://kids.britannica.com/kids/article/culture/399913'
            ]
          }
        ],
        quiz: [
          { question: 'Urbanization is?', options: ['City growth', 'Farming', 'Deforestation'], correct: 0 },
          { question: 'Culture includes?', options: ['Food', 'Traditions', 'Both'], correct: 2 },
          { question: 'GDP measures?', options: ['Wealth', 'Happiness', 'Size'], correct: 0 },
          { question: 'Renewable resource?', options: ['Coal', 'Solar', 'Oil'], correct: 1 },
          { question: 'Demography studies?', options: ['Rocks', 'Populations', 'Animals'], correct: 1 }
        ]
      }
    ]
  },
  History: {
    Beginner: [
      {
        title: 'Ancient Civilizations',
        topics: ['Egypt', 'Greece', 'Rome'],
        resources: [
          { type: 'video', title: 'Ancient Civilizations', content: 'https://youtu.be/IAQAAJo1fI0?si=P-pREYPNmdmSXd_f' },
          { type: 'game', title: 'Roman Empire Game', content: 'history_rome_game.html' },
          { type: 'activity', title: 'Build a Pyramid', content: 'Build a model of an Egyptian pyramid.' },
          { type: 'experiment', title: 'Greek Pottery', content: 'Create pottery inspired by ancient Greek designs.' },
          { 
            type: 'britannica', 
            title: 'Ancient History Resources', 
            content: [
              'https://kids.britannica.com/kids/article/ancient-civilization/627463',
              'https://kids.britannica.com/kids/article/ancient-Egypt/353087'
            ]
          }
        ],
        quiz: [
          { question: 'Pyramids in?', options: ['Greece', 'Egypt', 'Rome'], correct: 1 },
          { question: 'Greek democracy in?', options: ['Sparta', 'Athens', 'Troy'], correct: 1 },
          { question: 'Roman warriors?', options: ['Samurai', 'Gladiators', 'Knights'], correct: 1 },
          { question: 'Egyptian kings?', options: ['Emperors', 'Pharaohs', 'Shoguns'], correct: 1 },
          { question: 'Greek god of thunder?', options: ['Zeus', 'Poseidon', 'Hades'], correct: 0 }
        ]
      }
    ],
    Intermediate: [
      {
        title: 'Medieval Times',
        topics: ['Knights', 'Castles', 'Vikings'],
        resources: [
          { type: 'video', title: 'Medieval Life', content: 'https://youtu.be/yHughcfloZM?si=NE-O_MM9RnJOQU2r' },
          { type: 'game', title: 'Castle Builder', content: 'history_castle_game.html' },
          { type: 'activity', title: 'Design a Coat of Arms', content: 'Create a personal coat of arms.' },
          { type: 'experiment', title: 'Viking Ship Model', content: 'Build a model of a Viking longship.' },
          { 
            type: 'britannica', 
            title: 'Medieval Resources', 
            content: [
              'https://kids.britannica.com/kids/article/Middle-Ages/353464',
              'https://kids.britannica.com/kids/article/knight/353343'
            ]
          }
        ],
        quiz: [
          { question: 'Knights followed?', options: ['Chivalry', 'Honor', 'Bravery'], correct: 0 },
          { question: 'Castles were?', options: ['Homes', 'Fortresses', 'Schools'], correct: 1 },
          { question: 'Black Death was?', options: ['Flu', 'Plague', 'Smallpox'], correct: 1 },
          { question: 'Medieval wars?', options: ['Crusades', 'Olympics', 'Festivals'], correct: 0 },
          { question: 'Vikings came from?', options: ['England', 'Scandinavia', 'Africa'], correct: 1 }
        ]
      }
    ],
    Advanced: [
      {
        title: 'World Wars',
        topics: ['World War I', 'World War II'],
        resources: [
          { type: 'video', title: 'World War I Overview', content: 'https://youtu.be/BYmj1HXvU44?si=BBjYyLbc7eux7cvz' },
          { type: 'game', title: 'World War II Strategy', content: 'history_ww2_game.html' },
          { type: 'activity', title: 'Timeline of Events', content: 'Create a timeline of significant events in the world wars.' },
          { type: 'experiment', title: 'Propaganda Analysis', content: 'Analyze propaganda posters from the world wars.' },
          { 
            type: 'britannica', 
            title: 'World War Resources', 
            content: [
              'https://kids.britannica.com/kids/article/World-War-I/353933',
              'https://kids.britannica.com/kids/article/World-War-II/353934'
            ]
          }
        ],
        quiz: [
          { question: 'WWI started?', options: ['1914', '1939', '1899'], correct: 0 },
          { question: 'Holocaust was?', options: ['Battle', 'Genocide', 'Treaty'], correct: 1 },
          { question: 'D-Day was in?', options: ['1942', '1944', '1945'], correct: 1 },
          { question: 'Axis powers included?', options: ['Germany', 'USA', 'France'], correct: 0 },
          { question: 'Atomic bombs dropped on?', options: ['Tokyo', 'Hiroshima', 'Osaka'], correct: 1 }
        ]
      }
    ],
    Mastered: [
      {
        title: 'Modern History',
        topics: ['Cold War', 'Civil Rights Movement', 'Space Race'],
        resources: [
          { type: 'video', title: 'The Cold War', content: 'https://youtu.be/gxVsVA72wRU?si=e1fS8XlkrbQIN1JL' },
          { type: 'game', title: 'Space Race Challenge', content: 'history_space_game.html' },
          { type: 'activity', title: 'Debate Modern Issues', content: 'Participate in debates on modern historical events.' },
          { type: 'experiment', title: 'Documentary Analysis', content: 'Analyze and discuss a documentary on a modern historical event.' },
          { 
            type: 'britannica', 
            title: 'Modern History Resources', 
            content: [
              'https://kids.britannica.com/kids/article/Cold-War/352982',
              'https://kids.britannica.com/kids/article/civil-rights-movement/403522'
            ]
          }
        ],
        quiz: [
          { question: 'Cold War was?', options: ['Hot war', 'Political rivalry', 'Trade deal'], correct: 1 },
          { question: 'MLK Jr. was?', options: ['Scientist', 'Civil rights leader', 'President'], correct: 1 },
          { question: 'Man landed on moon?', options: ['1965', '1969', '1975'], correct: 1 },
          { question: 'Berlin Wall fell?', options: ['1985', '1989', '1991'], correct: 1 },
          { question: 'Internet started as?', options: ['ARPANET', 'WWW', 'Google'], correct: 0 }
        ]
      }
    ]
  },
  'Language Arts': {
    Beginner: [
      {
        title: 'Alphabet Adventures',
        topics: ['Letter recognition', 'Phonics', 'Simple words'],
        resources: [
          { type: 'video', title: 'ABC Song', content: 'https://youtu.be/hq3yfQnllfQ?si=unlX99jle9jzS0UZ' },
          { type: 'game', title: 'Letter Matching', content: 'lang_letter_game.html' },
          { type: 'activity', title: 'Trace Letters', content: 'Practice tracing letters A-Z' },
          { 
            type: 'britannica', 
            title: 'Language Resources', 
            content: [
              'https://kids.britannica.com/kids/article/alphabet/352740',
              'https://kids.britannica.com/kids/article/language/353360'
            ]
          }
        ],
        quiz: [
          { question: 'Letter after B?', options: ['A', 'C', 'D'], correct: 1 },
          { question: 'Sound of "M"?', options: ['/m/', '/s/', '/t/'], correct: 0 },
          { question: 'Vowel letter?', options: ['B', 'E', 'T'], correct: 1 },
          { question: 'How many letters?', options: ['20', '26', '30'], correct: 1 },
          { question: 'First letter in "apple"?', options: ['A', 'E', 'P'], correct: 0 }
        ]
      }
    ],
    Intermediate: [
      {
        title: 'Grammar Galaxy',
        topics: ['Nouns & verbs', 'Simple sentences', 'Punctuation'],
        resources: [
          { type: 'video', title: 'Parts of Speech', content: 'https://youtu.be/yNdpfnV-WQU?si=KMWYeKx4JDdXgC5P' },
          { type: 'game', title: 'Sentence Builder', content: 'lang_sentence_game.html' },
          { 
            type: 'britannica', 
            title: 'Grammar Resources', 
            content: [
              'https://kids.britannica.com/kids/article/grammar/353201',
              'https://kids.britannica.com/kids/article/parts-of-speech-at-a-glance/623423'
            ]
          }
        ],
        quiz: [
          { question: 'Which is a noun?', options: ['Run', 'Blue', 'Dog'], correct: 2 },
          { question: 'Sentence end? "Hello_"', options: ['.', '?', '!'], correct: 0 },
          { question: 'Past tense of "go"?', options: ['Goed', 'Went', 'Gone'], correct: 1 },
          { question: 'Plural of "child"?', options: ['Childs', 'Children', 'Childes'], correct: 1 },
          { question: '"Quickly" is a?', options: ['Noun', 'Verb', 'Adverb'], correct: 2 }
        ]
      }
    ],
    Advanced: [
      {
        title: 'Story Masters',
        topics: ['Paragraph structure', 'Descriptive writing', 'Short stories'],
        resources: [
          { type: 'video', title: 'Writing Workshop', content: 'https://youtu.be/AxInWagSaA0?si=mGNtXddNtkCtLA_g' },
          { type: 'activity', title: 'Create a Character', content: 'Design a character profile' },
          { 
            type: 'britannica', 
            title: 'Writing Resources', 
            content: [
              'https://kids.britannica.com/kids/article/writing/399998',
              'https://kids.britannica.com/kids/article/literature/353390'
            ]
          }
        ],
        quiz: [
          { question: 'Paragraph starts with?', options: ['Indent', 'Period', 'Comma'], correct: 0 },
          { question: 'Main character called?', options: ['Protagonist', 'Antagonist', 'Narrator'], correct: 0 },
          { question: 'Conflict is?', options: ['Problem', 'Solution', 'Setting'], correct: 0 },
          { question: 'First-person uses?', options: ['I', 'You', 'They'], correct: 0 },
          { question: 'Climax is?', options: ['Start', 'Middle', 'Peak'], correct: 2 }
        ]
      }
    ],
    Mastered: [
      {
        title: 'Literary Analysis',
        topics: ['Themes', 'Metaphors', 'Book reviews'],
        resources: [
          { type: 'video', title: 'Understanding Poetry', content: 'https://youtu.be/_g-PqUhqlQM?si=eE_r6ExmoBt4JnoP' },
          { type: 'activity', title: 'Analyze a Fable', content: 'Identify moral and characters' },
          { 
            type: 'britannica', 
            title: 'Literature Resources', 
            content: [
              'https://kids.britannica.com/kids/article/literature/353390',
              'https://kids.britannica.com/kids/article/poetry/353645'
            ]
          }
        ],
        quiz: [
          { question: '"Night curtain" means?', options: ['Darkness', 'Window', 'Bedtime'], correct: 0 },
          { question: 'Theme is?', options: ['Main idea', 'Character', 'Setting'], correct: 0 },
          { question: 'Metaphor is?', options: ['Comparison', 'Exaggeration', 'Sound effect'], correct: 0 },
          { question: 'Sonnet has lines?', options: ['10', '14', '20'], correct: 1 },
          { question: 'Foreshadowing is?', options: ['Flashback', 'Hint', 'Conclusion'], correct: 1 }
        ]
      }
    ]
  },
  'Physical Education': {
    Beginner: [
      {
        title: 'Movement Basics',
        topics: ['Running', 'Jumping', 'Balancing'],
        resources: [
          { type: 'video', title: 'Exercises', content: 'https://youtu.be/FB5-7tIiX-I?si=5xi67gggH3SHCXRx' },
          { type: 'activity', title: 'Obstacle Course', content: 'Set up simple home course' },
          { 
            type: 'britannica', 
            title: 'PE Resources', 
            content: [
              'https://kids.britannica.com/kids/article/exercise/390745'
            ]
          }
        ],
        quiz: [
          { question: 'Pre-exercise need?', options: ['Stretch', 'Candy', 'Sleep'], correct: 0 },
          { question: 'Running improves?', options: ['Strength', 'Endurance', 'Flexibility'], correct: 1 },
          { question: 'Balance uses?', options: ['Arms', 'Core', 'Legs'], correct: 1 },
          { question: 'Hydration is?', options: ['Drinking', 'Eating', 'Sleeping'], correct: 0 },
          { question: 'Warm-up purpose?', options: ['Prevent injury', 'Tire out', 'Skip exercise'], correct: 0 }
        ]
      }
    ],
    Intermediate: [
      {
        title: 'Sports Fundamentals',
        topics: ['Throwing', 'Catching', 'Teamwork'],
        resources: [
          { type: 'video', title: 'Ball Skills', content: 'https://youtu.be/11e9IzV2cCQ?si=T8BuWuIuBQQ9mFGU' },
          { type: 'game', title: 'Virtual Basketball', content: 'pe_basketball_game.html' },
          { 
            type: 'britannica', 
            title: 'Sports Resources', 
            content: [
              'https://kids.britannica.com/kids/article/sports/390852',
              'https://kids.britannica.com/kids/article/basketball/352831'
            ]
          }
        ],
        quiz: [
          { question: 'Basketball team?', options: ['5', '7', '11'], correct: 0 },
          { question: 'Soccer ball control?', options: ['Hands', 'Feet', 'Head'], correct: 1 },
          { question: 'Volleyball uses?', options: ['Bat', 'Racket', 'Hands'], correct: 2 },
          { question: 'Baseball innings?', options: ['7', '9', '11'], correct: 1 },
          { question: 'Teamwork is?', options: ['Solo', 'Cooperation', 'Competition'], correct: 1 }
        ]
      }
    ],
    Advanced: [
      {
        title: 'Fitness Challenges',
        topics: ['Endurance', 'Flexibility', 'Strength'],
        resources: [
          { type: 'video', title: 'Kids Yoga', content: 'https://youtu.be/gCE3amezH4c?si=CFbSluSy9c3illHR' },
          { type: 'activity', title: 'Daily Fitness Chart', content: 'Track exercises for 1 week' },
          { 
            type: 'britannica', 
            title: 'Fitness Resources', 
            content: [
              'https://kids.britannica.com/kids/article/yoga/390264'
            ]
          }
        ],
        quiz: [
          { question: 'Endurance is?', options: ['Strength', 'Stamina', 'Speed'], correct: 1 },
          { question: 'Yoga improves?', options: ['Flexibility', 'Strength', 'Both'], correct: 2 },
          { question: 'Plyometrics are?', options: ['Jumps', 'Lifts', 'Stretches'], correct: 0 },
          { question: 'Rest days are?', options: ['Wasted', 'Essential', 'Optional'], correct: 1 },
          { question: 'Heart rate measures?', options: ['Flexibility', 'Intensity', 'Skill'], correct: 1 }
        ]
      }
    ],
    Mastered: [
      {
        title: 'Sports Strategy',
        topics: ['Game tactics', 'Nutrition', 'Injury prevention'],
        resources: [
          { type: 'video', title: 'Sports Science', content: 'https://youtu.be/9Hqdrx1HPfA?si=MZ5Y-9sZDCuTuX62' },
          { type: 'activity', title: 'Design a Workout', content: 'Create balanced exercise plan' },
          { 
            type: 'britannica', 
            title: 'Sports Science Resources', 
            content: [
              'https://kids.britannica.com/kids/article/healthy-living/609707'
            ]
          }
        ],
        quiz: [
          { question: 'Offense is?', options: ['Defending', 'Attacking', 'Resting'], correct: 1 },
          { question: 'Carbs provide?', options: ['Energy', 'Muscles', 'Hydration'], correct: 0 },
          { question: 'ACL is in?', options: ['Arm', 'Knee', 'Ankle'], correct: 1 },
          { question: 'Periodization is?', options: ['Timing', 'Training plan', 'Diet'], correct: 1 },
          { question: 'VO₂ max measures?', options: ['Strength', 'Endurance', 'Flexibility'], correct: 1 }
        ]
      }
    ]
  },
  'Coding': {
    Beginner: [
      {
        title: 'Coding Concepts',
        topics: ['Sequences', 'Basic commands', 'Debugging'],
        resources: [
          { type: 'video', title: 'What is Coding?', content: 'https://youtu.be/_j4Lj-BT00g?si=9zGiulUW9FRtY4LQ' },
          { type: 'game', title: 'Block Puzzle', content: 'coding_block_game.html' },
          { 
            type: 'britannica', 
            title: 'Coding Resources', 
            content: [
              'https://kids.britannica.com/kids/article/computer/352990',
            ]
          }
        ],
        quiz: [
          { question: '"Debug" means?', options: ['Fix errors', 'Make faster', 'Delete code'], correct: 0 },
          { question: 'First step in coding?', options: ['Type', 'Plan', 'Debug'], correct: 1 },
          { question: 'Computer language?', options: ['Python', 'English', 'Math'], correct: 0 },
          { question: 'Sequence is?', options: ['Order', 'Loop', 'Condition'], correct: 0 },
          { question: 'Binary uses?', options: ['0-1', 'A-Z', '1-10'], correct: 0 }
        ]
      }
    ],
    Intermediate: [
      {
        title: 'Loops & Logic',
        topics: ['Repeat patterns', 'Conditionals', 'Functions'],
        resources: [
          { type: 'video', title: 'Loop Basics', content: 'https://youtu.be/r3Ti5Xp9W8A?si=G9JGT_ay237IfX7y' },
          { type: 'game', title: 'Maze Solver', content: 'coding_maze_game.html' },
          { 
            type: 'britannica', 
            title: 'Programming Resources', 
            content: [
              'https://kids.britannica.com/kids/article/computer/352990',
            ]
          }
        ],
        quiz: [
          { question: 'Infinite loop?', options: ['For', 'While', 'Both'], correct: 2 },
          { question: 'If-else is?', options: ['Loop', 'Conditional', 'Function'], correct: 1 },
          { question: 'Boolean is?', options: ['True/False', 'Number', 'Text'], correct: 0 },
          { question: 'For loop counts?', options: ['Yes', 'No', 'Sometimes'], correct: 0 },
          { question: 'Function is?', options: ['Variable', 'Reusable code', 'Loop'], correct: 1 }
        ]
      }
    ],
    Advanced: [
      {
        title: 'Game Design',
        topics: ['Variables', 'Events', 'Sprites'],
        resources: [
          { type: 'video', title: 'Make a Platformer', content: 'https://youtu.be/TOQTZ6N_eVg?si=S6-m-pNlrXpR9IU3' },
          { type: 'activity', title: 'Design a Character', content: 'Create game sprite' },
          { 
            type: 'britannica', 
            title: 'Game Dev Resources', 
            content: [
              'https://kids.britannica.com/kids/article/electronic-games/400103',
            ]
          }
        ],
        quiz: [
          { question: 'Sprite is?', options: ['Sound', 'Character', 'Code'], correct: 1 },
          { question: 'Collision is?', options: ['Color', 'Impact', 'Movement'], correct: 1 },
          { question: 'FPS measures?', options: ['Speed', 'Quality', 'Size'], correct: 0 },
          { question: 'Hitbox is?', options: ['Damage area', 'Visual area', 'Sound area'], correct: 0 },
          { question: 'AI in games?', options: ['Player', 'Opponent', 'Both'], correct: 2 }
        ]
      }
    ],
    Mastered: [
      {
        title: 'Real Projects',
        topics: ['Algorithms', 'Optimization', 'Publishing'],
        resources: [
          { type: 'video', title: 'App Development', content: 'hhttps://youtu.be/5V9f3MT86M8?si=NV2ttV8dmMrqNW1l' },
          { type: 'activity', title: 'Build a Portfolio', content: 'Showcase 3 projects' },
          { 
            type: 'britannica', 
            title: 'Advanced Coding Resources', 
            content: [
              'https://kids.britannica.com/kids/article/artificial-intelligence/390648'
            ]
          }
        ],
        quiz: [
          { question: 'Algorithm is?', options: ['Recipe', 'Story', 'Painting'], correct: 0 },
          { question: 'Git is for?', options: ['Version control', 'Graphics', 'Sound'], correct: 0 },
          { question: 'API is?', options: ['Application interface', 'Hardware', 'Game'], correct: 0 },
          { question: 'Optimization?', options: ['More code', 'Efficiency', 'Features'], correct: 1 },
          { question: 'DevOps combines?', options: ['Design+Code', 'Development+Operations', 'Data+AI'], correct: 1 }
        ]
      }
    ]
  }
};

module.exports = { Knowledge };