import React, { useState } from "react";
import "./Login.css";

const ScienceExplorer = () => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const scienceTopics = {
    biology: [
      {
        id: 1,
        name: "Human Body Systems",
        image: "/human.jpg",
        description: "Discover how your body works!",
        keyFacts: [
          "🫀 Heart: Your fist-sized pump that beats 100,000 times daily, circulating blood through 96,000 km of blood vessels",
          "🧠 Brain: The command center with 86 billion neurons, controlling thoughts, movements and senses. Uses 20% of body's energy!",
          "🫁 Lungs: Sponge-like organs with 300 million alveoli. Adults breathe 11,000 liters of air daily",
          "🦴 Skeleton: 206 bones providing structure. Bone marrow makes 2 million red blood cells every second",
          "🍽️ Digestive System: 9-meter long tube from mouth to anus. Stomach acids are strong enough to dissolve metal",
          "🧪 Liver: The body's chemical factory. Detoxifies blood, makes proteins, and stores vitamins",
          "🛡️ Skin: Body's largest organ (2 sq.m). Regulates temperature and blocks germs. Renews itself every 28 days",
          "🧬 DNA: Genetic code in every cell. Uncoiled, your DNA would stretch to the Moon and back 3000 times!",
          "💪 Muscles: 600+ muscles making 40% body weight. Eye muscles move 100,000 times daily",
          "🩸 Immune System: White blood cells patrol 24/7. Fever helps fight infection by slowing pathogens",
          "🧫 Microbiome: 39 trillion bacteria in gut help digestion. Outnumber human cells 3:1",
          "👀 Eyes: Distinguish 10 million colors. Cornea is the only tissue without blood vessels",
          "👂 Ears: Detect sounds from 20Hz to 20,000Hz. Tiny hair cells translate vibrations to signals",
          "👅 Taste Buds: Regenerate every 10 days. Umami is the fifth taste (savory/meaty)",
          "⚡ Nervous System: Nerves transmit signals at 400 km/h. Pain signals are slowest (3 km/h)"
        ]
      },
      {
        id: 2,
        name: "Amazing Animals",
        image: "/animals.jpeg",
        description: "Explore the animal kingdom!",
        keyFacts: [
          "🐒 Mammals: Warm-blooded, milk-producing. Includes whales (largest), bats (only flying), and platypus (egg-laying)",
          "🦅 Birds: 10,000 species with feathers. Arctic terns fly 71,000 km yearly migration",
          "🐍 Reptiles: Cold-blooded scaly animals. Some snakes smell with tongues, crocodiles can hold breath for 1 hour",
          "🐝 Insects: 1 million+ species. Beetles make 25% of all animals. Ants can carry 50x their weight",
          "🐙 Ocean Life: Octopuses have 3 hearts/blue blood. Whales communicate across 1000km. Corals are living animals",
          "🐆 Cheetahs: Fastest land animal (112 km/h). Can accelerate 0-100 km/h in 3 seconds",
          "🐘 Elephants: Largest land animal. Trunk has 40,000 muscles. Communicate via infra-sound",
          "🦈 Sharks: Existed 450 million years. Electroreceptors detect prey. Whale sharks live 130 years",
          "🐜 Ants: Form supercolonies spanning continents. Leafcutter ants farm fungus",
          "🐧 Penguins: Drink saltwater using special glands. Emperor penguins dive 500m deep",
          "🦎 Chameleons: Independent 360° eye movement. Tongue acceleration: 0-100 km/h in 1/100th second",
          "🦉 Owls: Silent flight from fringed feathers. Can rotate head 270 degrees",
          "🐝 Honeybees: Perform waggle dance to show food locations. Make 1kg honey from 8 million flowers",
          "🦒 Giraffes: 6-foot neck with same vertebrae count as humans. Blue-black tongue prevents sunburn",
          "🐻 Polar Bears: Transparent fur, black skin. Can smell prey 32 km away. Paws have anti-slip texture"
        ]
      },
      {
        id: 3,
        name: "Plant World",
        image: "/plants.jpg",
        description: "Learn about green life!",
        keyFacts: [
          "🌿 Photosynthesis: Plants use sunlight + CO₂ + water → sugar + oxygen. 1 leaf makes 5ml oxygen/hour",
          "🌳 Tree Parts: Roots (anchor/absorb), Trunk (transports water), Leaves (food factories), Flowers (reproduction)",
          "🌺 Plant Types: Deciduous (seasonal leaves), Evergreen (year-round leaves), Carnivorous (eat insects)",
          "🌱 Growth: Bamboo grows 1m/day. Giant sequoias reach 95m tall. Oldest tree (Methuselah) is 4,850 years old",
          "🍄 Fungi: Neither plants nor animals. Mushrooms are fungal fruits. Some fungi glow in the dark!",
          "🌻 Sunflowers: Track sun (heliotropism). Mature flowers face east. Single head contains 2000 seeds",
          "🌴 Palm Trees: Ancient plants dating back 80 million years. Coconut palms can float oceans for months",
          "🌵 Cacti: Store 3000L water. Spines are modified leaves. Photosynthesize through stems",
          "🍃 Leaf Colors: Chlorophyll (green), Carotenoids (yellow/orange), Anthocyanins (red/purple)",
          "🌸 Pollination: Bees pollinate 70% crops. Some flowers heat up to attract insects",
          "🌾 Grasses: Cover 20% Earth's surface. Wheat roots grow 100km through soil",
          "🌊 Kelp: Fastest growing plant (60cm/day). Forms underwater forests supporting marine life",
          "🪴 Venus Flytrap: Closes in 0.1 seconds. Needs 3-5 digestion cycles before reopening",
          "🍓 Fruits: Develop from flowers. Avocados were food for giant sloths. Tomatoes are berries",
          "🌻 Seed Dispersal: By wind (dandelion), water (coconut), animals (burrs), and explosion (witch hazel)"
        ]
      },
    ],
    chemistry: [
      {
        id: 1,
        name: "States of Matter",
        image: "/matter.jpeg",
        description: "Solid, liquid, gas and beyond!",
        keyFacts: [
          "❄️ Solids: Fixed shape (ice). Particles vibrate in place. Melting → liquid (0°C for water)",
          "💧 Liquids: Take container shape (water). Freezing → solid. Evaporation → gas (100°C boiling)",
          "☁️ Gases: Fill space (steam). Condensation → liquid. Sublimation: Dry ice (solid CO₂) → gas",
          "🔥 Plasma: 99% visible universe (stars). Electrically charged particles. Created at 20,000°C+",
          "⚛️ Bose-Einstein Condensate: Near absolute zero (-273°C). Atoms move super slowly",
        "🧊 Freezing Point: Water → ice at 0°C. Salt lowers freezing point (used on icy roads)",
        "🌡️ Boiling Point: Water → steam at 100°C. Pressure affects boiling point (higher altitude = lower boiling point)",
        "🧪 Melting: Solid → liquid. Ice cubes melt at room temperature",
        "🌀 Evaporation: Liquid → gas. Happens at surface (puddles drying)",
        "🌫️ Condensation: Gas → liquid. Dew forms on grass in the morning",
        "🧊 Sublimation: Solid → gas without becoming liquid. Dry ice turns into gas",
        "🧪 Deposition: Gas → solid without becoming liquid. Frost forms on windows",
        "🌡️ Temperature: Measures heat. Thermometers use liquids that expand when heated",
        "🧊 Ice: Expands when freezing. Ice floats because it's less dense than water",
        "💨 Gas Laws: Pressure, volume, temperature are related. Balloons expand in heat",
        "🧪 Changes of State: Heating/cooling causes transitions between solid, liquid, gas"
        ]
      },
      {
        id: 2,
        name: "Elements & Atoms",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Periodic_table_%28polyatomic%29.svg/1920px-Periodic_table_%28polyatomic%29.svg.png",
        description: "Building blocks of everything!",
        keyFacts: [
        "⚛️ Atoms: The smallest part of an element. Everything is made of atoms!",
        "🧪 Elements: Made of one type of atom. Examples: Oxygen, gold, and carbon.",
        "🔬 Tiny: Millions of atoms fit on the tip of a pin. You can’t see them without a microscope!",
        "⚡ Parts: Atoms have protons (+), neutrons (no charge), and electrons (-).",
        "🌀 Electrons: Zoom around the nucleus like planets around the Sun.",
        "🧲 Magnetism: Some metals (like iron) have atoms that stick together like magnets.",
        "💎 Diamond: Made of carbon atoms arranged in a strong pattern.",
        "🧪 Water: Made of 2 hydrogen atoms and 1 oxygen atom (H₂O).",
        "🔥 Fire: Atoms rearrange to make new things, like smoke and ash.",
        "🧪 Air: Mostly nitrogen and oxygen atoms floating around us.",
        "🧪 Gold: Shiny and never rusts because its atoms don’t react easily.",
        "🧪 Salt: Made of sodium and chlorine atoms (NaCl).",
        "🧪 Plastic: Long chains of carbon and hydrogen atoms.",
        "🧪 Helium: A gas with very light atoms. It makes balloons float!",
        "🧪 Atoms Forever: Atoms can’t be created or destroyed, just rearranged."
        ]
      },
      {
        id: 3,
        name: "Chemical Reactions",
        image: "/chemical.jpg",
        description: "How substances transform!",
        keyFacts: [
          "🔥 Fire: Needs fuel, oxygen, and heat. Example: Burning wood makes ash and smoke.",
          "🍞 Baking: Mixing flour, water, and yeast makes dough rise. Heat turns it into bread!",
          "🧪 Bubbles: Mix baking soda and vinegar to make fizzy bubbles (carbon dioxide gas).",
          "🌱 Photosynthesis: Plants use sunlight to turn water and CO₂ into food (sugar) and oxygen.",
          "🧼 Cleaning: Soap breaks down dirt and oil so water can wash it away.",
          "🍋 Acid Test: Lemon juice is sour because it’s acidic. Baking soda is a base and can neutralize it.",
          "🧪 Rust: Iron reacts with oxygen and water to form rust. It’s a slow chemical reaction.",
          "💥 Explosions: Some reactions happen very fast, like fireworks or popping balloons.",
          "🧪 Color Change: Mixing cabbage juice with vinegar (acid) turns it pink, with baking soda (base) turns it green.",
          "🧴 Plastic: Made from oil through chemical reactions. It’s lightweight and doesn’t break easily.",
          "🧪 Glow Sticks: A chemical reaction makes them glow in the dark. Snap and shake to activate!",
          "🧪 Batteries: Store chemical energy and turn it into electricity to power toys and gadgets.",
          "🧪 Cooking: Heat causes chemical changes in food, like turning eggs from liquid to solid.",
          "🧪 Melting Ice: Ice turns into water when it gets warm. Water turns into steam when boiled.",
          "🧪 Mixing Colors: Red + blue = purple, yellow + blue = green. It’s like magic!"
        ]
      },
      {
        id: 4,
        name: "Everyday Chemistry",
        image: "/chemistry.jpeg",
        description: "Chemistry around us!",
        keyFacts: [
          "🧼 Soap: Hydrophilic (water-loving) head + hydrophobic (oil-loving) tail. Traps dirt in micelles",
          "🍌 Food Chemistry: Enzymes ripen fruits. Vitamin C prevents browning. Capsaicin makes chili hot",
          "💊 Medicine: Aspirin from willow bark. Penicillin from mold. pH balance crucial for drugs",
          "♻️ Recycling: Aluminum melts at 660°C (saves 95% energy vs new). Plastic codes show resin types",
          "🧪 Batteries: Chemical energy → electricity. Lithium-ion in phones, lead-acid in cars",
          "🔥 Fireworks: Metal salts create colors (strontium = red, copper = blue, sodium = yellow)",
          "🧬 Cleaning Products: Bleach oxidizes stains. Vinegar (acetic acid) dissolves mineral deposits",
          "⚡ Photography: Silver halides capture light. Developing fixes the image",
          "🧪 Cosmetics: Emulsions mix oil/water. Sunscreen blocks UV rays with zinc oxide or titanium dioxide",
          "🔥 Cooking: Maillard reaction browns food. Baking soda (base) reacts with acids to rise dough",
          "🧬 Plastics: Polymers from petroleum. Polyethylene in bags, polystyrene in cups",
          "⚡ Adhesives: Glues use polymers to bond surfaces. Superglue reacts with moisture to harden",
          "🧪 Textiles: Nylon, polyester are synthetic fibers. Cotton is natural cellulose",
          "🔥 Perfumes: Volatile compounds evaporate to release scents. Alcohol carries fragrance",
          "🧬 Detergents: Surfactants lower water's surface tension to remove grease and dirt"
        ]
      }
    ],
    physics: [
      {
        id: 1,
        name: "Forces & Motion",
        image: "/forces.jpg",
        description: "Why things move!",
        keyFacts: [
          "🚀 Newton's Laws: 1) Objects keep moving 2) F=ma 3) Every action has equal reaction",
          "🌎 Gravity: 9.8m/s² on Earth. Moon has 1/6th gravity. Black holes have extreme gravity",
          "🌀 Friction: Slows motion (brakes). Air resistance affects falling. Lubricants reduce friction",
          "⚖️ Pressure: Water pressure increases 1 atm/10m depth. Airplanes pressurize cabins at 2,400m level",
          "🏀 Inertia: Objects resist change in motion. Seatbelts protect us during sudden stops",
          "🚴 Momentum: Mass × velocity. Harder to stop a moving truck than a bicycle",
          "🪂 Terminal Velocity: Maximum speed when air resistance balances gravity (skydiving)",
          "🎢 Centripetal Force: Keeps things moving in circles (roller coasters, planets orbiting)",
          "⚡ Static Electricity: Rubbing balloons creates charges. Lightning is giant static discharge",
          "🧲 Magnetism: Opposite poles attract, like poles repel. Earth has a magnetic field",
          "🚤 Buoyancy: Floating objects displace water. Ships float because of their shape",
          "🛹 Simple Machines: Levers, pulleys, ramps make work easier. See-saws are levers",
          "🚗 Motion Graphs: Distance-time (speed), velocity-time (acceleration)",
          "🪐 Orbits: Balance between gravity and forward motion. Satellites orbit Earth",
          "⚙️ Work: Force × distance. Lifting a box = work, holding it = no work"
        ]
      },
      {
        id: 2,
        name: "Energy Forms",
        image: "/energy.png",
        description: "Powering our world!",
        keyFacts: [
          "⚡ Electricity: Powers lights, TVs, and toys. Comes from batteries or power plants.",
          "🔥 Heat Energy: Makes things warm. The Sun gives us heat and light energy.",
          "🌞 Solar Power: Sunlight turns into electricity using solar panels.",
          "💨 Wind Energy: Wind spins turbines to make electricity.",
          "💧 Water Energy: Flowing water in rivers or dams can make electricity.",
          "🔋 Batteries: Store energy and release it when you turn on a toy or flashlight.",
          "🚗 Cars: Use gasoline (chemical energy) to move (kinetic energy).",
          "🍎 Food: Gives us energy to run, play, and think. It’s stored chemical energy.",
          "💡 Light Bulbs: Turn electrical energy into light and heat.",
          "🧊 Ice: Melts into water when it gains heat energy.",
          "🔥 Fire: Releases heat and light energy when wood burns.",
          "🎢 Roller Coasters: Use gravity and motion energy to go fast and have fun!",
          "🔊 Sound: Energy from vibrations. Loud sounds have more energy than quiet ones.",
          "🌍 Earth’s Energy: Comes from the Sun (light and heat) and inside the Earth (geothermal).",
          "♻️ Saving Energy: Turn off lights and devices when not using them to save power."
  
        ]
      },
      {
        id: 3,
        name: "Light & Color",
        image: "/light.jpeg",
        description: "The science of seeing!",
        keyFacts: [
          "🌈 Spectrum: ROYGBIV (red to violet). Red has longest wavelength (700nm), violet shortest (400nm)",
          "👁️ Vision: Rods (low light) and cones (color). Dogs see blue/yellow. Mantis shrimp see 16 colors!",
          "🔍 Optics: Convex lenses magnify. Microscopes use 2 lenses. Fiber optics use total internal reflection",
          "🎨 Color: Objects reflect certain wavelengths. Pigments subtract colors. RGB light makes white",
        "🌞 Sunlight: White light = all colors. Rainbows form when light refracts through water droplets",
        "🔦 Shadows: Form when light is blocked. Umbra = full shadow, Penumbra = partial shadow",
        "👓 Lenses: Convex (focus light), Concave (spread light). Glasses correct vision",
        "🔭 Telescopes: Use lenses/mirrors to see distant objects. Hubble Space Telescope orbits Earth",
        "💡 Lasers: Focused light beams. Used in surgery, barcode scanners, and pointers",
        "🌌 Aurora: Solar particles excite gases in Earth's atmosphere. Creates colorful lights",
        "📸 Cameras: Use lenses to focus light. Film or sensors capture the image",
        "🔮 Prisms: Split white light into colors. Newton used prisms to study light",
        "👁️‍🗨️ Human Eye: Lens focuses light on retina. Brain processes the image",
        "🌠 Bioluminescence: Living things make light (fireflies, jellyfish, glowworms)",
        "💎 Diamonds: Sparkle because light bends and reflects inside them"
        ]
      },
      {
        id: 4,
        name: "Space Physics",
        image: "/space.jpeg",
        description: "Universal laws!",
        keyFacts: [
          "🌌 Relativity: Time slows near mass. GPS satellites need relativity corrections. E=mc² links mass-energy",
          "🪐 Orbits: Balance between velocity and gravity. ISS orbits every 90min. Geostationary satellites match Earth's spin",
          "☄️ Cosmic Speed: Light speed = 300,000 km/s. Sunlight takes 8min to Earth. Andromeda galaxy: 2.5M light-years",
          "🌠 Dark Matter: 27% universe. Detected through gravity. Milky Way halo has 90% dark matter",
          "🌌 Gravity: Keeps planets orbiting the Sun. Makes things fall to the ground.",
          "🪐 Orbits: Planets move around the Sun in oval paths. Moons orbit planets.",
          "🚀 Rockets: Use fuel to push against gravity and go into space.",
          "🌞 The Sun: A giant ball of gas that gives us light and heat.",
          "🌍 Earth: Spins once a day (24 hours) and orbits the Sun once a year (365 days).",
          "🌕 Moon: Orbits Earth. It has no air or water, just rocks and dust.",
          "⭐ Stars: Giant balls of gas that make light and heat. The Sun is a star!",
          "🌌 Galaxies: Huge groups of stars. Our galaxy is called the Milky Way.",
          "🪐 Planets: 8 in our Solar System. Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.",
          "☄️ Comets: Ice and dust balls that orbit the Sun. They have long tails.",
          "🌠 Meteors: Space rocks that burn up in Earth’s atmosphere, making shooting stars.",
          "🛰️ Satellites: Man-made objects that orbit Earth. They help with TV, weather, and GPS.",
          "🌌 Black Holes: Places with super-strong gravity. Even light can’t escape!",
          "🚀 Space Travel: Astronauts float in space because there’s no gravity.",
          "🌌 Universe: Everything that exists—stars, planets, galaxies, and more!"
        ]
      }
    ]
  };


  const handleLearnMore = (topic) => {
    setSelectedTopic(topic);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedTopic(null);
  };

  return (
    <div className="container content">
      <h1 className="header">Science Fact Explorer</h1>

      {/* Biology Section */}
      <div className="category-section">
        <h2 className="category-title biology-bg">Biology World</h2>
        <div className="grid-container">
          {scienceTopics.biology.map((topic) => (
            <div key={topic.id} className="science-card">
              <img src={topic.image} alt={topic.name} className="card-image" />
              <h3>{topic.name}</h3>
              <p>{topic.description}</p>
              <button
                className="learn-more-btn biology-btn"
                onClick={() => handleLearnMore(topic)}
              >
                Discover More
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Chemistry Section */}
      <div className="category-section">
        <h2 className="category-title chemistry-bg">Chemistry World</h2>
        <div className="grid-container">
          {scienceTopics.chemistry.map((topic) => (
            <div key={topic.id} className="science-card">
              <img src={topic.image} alt={topic.name} className="card-image" />
              <h3>{topic.name}</h3>
              <p>{topic.description}</p>
              <button
                className="learn-more-btn chemistry-btn"
                onClick={() => handleLearnMore(topic)}
              >
                Discover More
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Physics Section */}
      <div className="category-section">
        <h2 className="category-title physics-bg">Physics World</h2>
        <div className="grid-container">
          {scienceTopics.physics.map((topic) => (
            <div key={topic.id} className="science-card">
              <img src={topic.image} alt={topic.name} className="card-image" />
              <h3>{topic.name}</h3>
              <p>{topic.description}</p>
              <button
                className="learn-more-btn physics-btn"
                onClick={() => handleLearnMore(topic)}
              >
                Discover More
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {showModal && selectedTopic && (
        <div className="modal-overlay">
          <div className="science-modal">
            <div className="modal-header">
              <h2>{selectedTopic.name}</h2>
              <button className="close-btn" onClick={closeModal}>×</button>
            </div>
            <img 
              src={selectedTopic.image} 
              alt={selectedTopic.name} 
              className="modal-image"
            />
            <div className="modal-content">
              <div className="modal-section">
                <h3>🔍 Key Facts</h3>
                <ul className="facts-list">
                  {selectedTopic.keyFacts.map((fact, index) => (
                    <li key={index}>{fact}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .header {
          text-align: center;
          color: #2c3e50;
          font-size: 2.5rem;
          margin-bottom: 2rem;
        }

        .category-section {
          margin: 3rem 0;
        }

        .category-title {
          padding: 1rem;
          border-radius: 8px;
          color: white;
          margin-bottom: 1.5rem;
        }

        .biology-bg { background: #27ae60; }
        .chemistry-bg { background: #e67e22; }
        .physics-bg { background: #2980b9; }

        .grid-container {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .science-card {
          background: white;
          border-radius: 10px;
          padding: 1rem;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          transition: transform 0.2s;
        }

        .science-card:hover {
          transform: translateY(-5px);
        }

        .card-image {
          width: 100%;
          height: 200px;
          object-fit: cover;
          border-radius: 8px;
        }

        .learn-more-btn {
          width: 100%;
          padding: 0.8rem;
          border: none;
          border-radius: 5px;
          color: white;
          font-weight: bold;
          cursor: pointer;
          margin-top: 1rem;
          transition: opacity 0.2s;
        }

        .learn-more-btn:hover {
          opacity: 0.9;
        }

        .biology-btn { background: #27ae60; }
        .chemistry-btn { background: #e67e22; }
        .physics-btn { background: #2980b9; }

        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }

        .science-modal {
            background: white;
            border-radius: 10px;
            padding: 2rem;
            max-width: 800px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .close-btn {
          background: none;
          border: none;
          font-size: 2rem;
          cursor: pointer;
          color: #7f8c8d;
        }

        .modal-image {
            width: 100%;
            height: auto;
            max-height: 400px;
            object-fit: contain;
            border-radius: 8px;
            margin-bottom: 1.5rem;
         }

        .modal-content {
          display: grid;
          gap: 2rem;
        }
        .modal-section h3 {
          color: #2c3e50;
          margin-bottom: 1rem;
        }

        .modal-section {
          background: #f8f9fa;
          padding: 1.5rem;
          border-radius: 8px;
          margin: 1rem 0;
        }
        
        .facts-list li {
          margin: 1rem 0;
          padding: 1rem;
          background: white;
          border-radius: 5px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
      `}</style>
    </div>
  );
};

export default ScienceExplorer;