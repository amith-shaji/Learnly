import React, { useState } from "react";
import "./Login.css";

const Exercise = () => {
  const [selectedActivity, setSelectedActivity] = useState(null);

  const activities = [
    {
      id: 1,
      type: "exercise",
      name: "Jumping Jacks",
      image: "/jumpingjacks.jpg",
      description: "A fun full-body exercise that gets your heart pumping!",
      steps: [
        "Stand straight with your feet together and arms at your sides.",
        "Jump up, spread your legs, and raise your arms above your head.",
        "Jump back to the starting position.",
        "Repeat for 1-2 minutes.",
      ],
      benefits: [
        "Improves cardiovascular health.",
        "Strengthens muscles and bones.",
        "Boosts energy and mood.",
      ],
    },
    {
      id: 2,
      type: "exercise",
      name: "Squats",
      image: "/squats.png",
      description: "A great exercise for strong legs and core!",
      steps: [
        "Stand with your feet shoulder-width apart.",
        "Lower your body by bending your knees and pushing your hips back.",
        "Keep your chest up and back straight.",
        "Return to the starting position and repeat.",
      ],
      benefits: [
        "Strengthens leg muscles.",
        "Improves balance and posture.",
        "Helps with daily activities like sitting and standing.",
      ],
    },
    {
      id: 3,
      type: "meditation",
      name: "Breathing Meditation",
      image: "/breathing.png",
      description: "A simple meditation to calm your mind and body.",
      steps: [
        "Sit or lie down in a comfortable position.",
        "Close your eyes and take a deep breath in through your nose.",
        "Hold your breath for a few seconds.",
        "Slowly exhale through your mouth.",
        "Repeat for 5-10 minutes.",
      ],
      benefits: [
        "Reduces stress and anxiety.",
        "Improves focus and concentration.",
        "Helps you feel calm and relaxed.",
      ],
    },
    {
      id: 4,
      type: "meditation",
      name: "Body Scan Meditation",
      image: "/bodyscanmed.jpg",
      description: "A relaxing way to connect with your body.",
      steps: [
        "Lie down or sit comfortably.",
        "Close your eyes and take a few deep breaths.",
        "Focus on each part of your body, starting from your toes to your head.",
        "Notice any tension and let it go as you breathe out.",
      ],
      benefits: [
        "Increases body awareness.",
        "Reduces muscle tension.",
        "Promotes relaxation and better sleep.",
      ],
    },
    {
      id: 5,
      type: "exercise",
      name: "Yoga Stretches",
      image: "/yoga.png",
      description: "Gentle stretches to improve flexibility and relaxation.",
      steps: [
        "Start in a comfortable seated position.",
        "Stretch your arms overhead and take a deep breath.",
        "Bend forward and touch your toes.",
        "Hold each stretch for 10-15 seconds.",
      ],
      benefits: [
        "Improves flexibility and posture.",
        "Reduces stress and tension.",
        "Helps you feel calm and centered.",
      ],
    },
    {
        id: 6,
        type: "exercise",
        name: "Animal Walks",
        image: "/animalwalk.jpeg",
        description: "Pretend to be different animals and move like them!",
        steps: [
          "Walk like a bear on all fours.",
          "Hop like a bunny.",
          "Waddle like a penguin.",
          "Crawl like a crab.",
        ],
        benefits: [
          "Improves coordination and balance.",
          "Strengthens muscles.",
          "Makes exercise fun and creative.",
        ],
      },
      {
        id: 7,
        type: "exercise",
        name: "Hula Hooping",
        image: "/hoop.jpeg",
        description: "Spin a hula hoop around your waist for a fun workout!",
        steps: [
          "Stand with your feet shoulder-width apart.",
          "Place the hula hoop around your waist.",
          "Spin the hoop and move your hips in a circular motion.",
          "Keep the hoop spinning for as long as you can!",
        ],
        benefits: [
          "Improves core strength and flexibility.",
          "Enhances coordination.",
          "Burns calories while having fun.",
        ],
      },
      {
        id: 8,
        type: "exercise",
        name: "Obstacle Course",
        image: "/obstacle.png",
        description: "Set up a fun course and challenge yourself!",
        steps: [
          "Use cones, ropes, and cushions to create obstacles.",
          "Crawl under tables, jump over pillows, and run around cones.",
          "Time yourself and try to beat your record!",
        ],
        benefits: [
          "Improves agility and speed.",
          "Encourages problem-solving.",
          "Makes exercise exciting and competitive.",
        ],
      },
      {
        id: 9,
        type: "exercise",
        name: "Dance Party",
        image: "/dance.jpg",
        description: "Turn up the music and dance your heart out!",
        steps: [
          "Play your favorite songs.",
          "Move your body to the beat.",
          "Try different dance moves like jumping, spinning, and twisting.",
        ],
        benefits: [
          "Boosts mood and energy.",
          "Improves cardiovascular health.",
          "Encourages creativity and self-expression.",
        ],
      },
      {
        id: 10,
        type: "exercise",
        name: "Balloon Volleyball",
        image: "/balloon.png",
        description: "Play volleyball with a balloon—no net required!",
        steps: [
          "Blow up a balloon.",
          "Hit the balloon back and forth with your hands.",
          "Try to keep the balloon from touching the ground.",
        ],
        benefits: [
          "Improves hand-eye coordination.",
          "Encourages teamwork and communication.",
          "A fun indoor activity.",
        ],
      },
    
      // New Meditations
      {
        id: 11,
        type: "meditation",
        name: "Rainbow Meditation",
        image: "/rainbow.jpg",
        description: "Imagine a rainbow to feel calm and happy.",
        steps: [
          "Sit or lie down in a comfortable position.",
          "Close your eyes and take deep breaths.",
          "Imagine a beautiful rainbow in the sky.",
          "Picture each color of the rainbow and feel its energy.",
        ],
        benefits: [
          "Reduces stress and anxiety.",
          "Boosts creativity and imagination.",
          "Helps you feel peaceful and joyful.",
        ],
      },
      {
        id: 12,
        type: "meditation",
        name: "Gratitude Meditation",
        image: "/gratitude.jpeg",
        description: "Focus on things you are thankful for.",
        steps: [
          "Sit comfortably and close your eyes.",
          "Take a few deep breaths.",
          "Think about things you are grateful for (family, friends, pets, etc.).",
          "Say 'thank you' in your mind for each thing.",
        ],
        benefits: [
          "Increases feelings of happiness.",
          "Teaches gratitude and positivity.",
          "Helps you appreciate the little things in life.",
        ],
      },
      {
        id: 13,
        type: "meditation",
        name: "Bubble Breathing",
        image: "/bubble.jpg",
        description: "Pretend to blow bubbles to practice deep breathing.",
        steps: [
          "Sit or stand comfortably.",
          "Take a deep breath in through your nose.",
          "Pretend to blow bubbles by exhaling slowly through your mouth.",
          "Repeat for 5-10 breaths.",
        ],
        benefits: [
          "Calms the mind and body.",
          "Improves focus and concentration.",
          "Makes breathing exercises fun.",
        ],
      },
      {
        id: 14,
        type: "meditation",
        name: "Nature Walk Meditation",
        image: "/naturewalk.jpg",
        description: "Take a mindful walk and connect with nature.",
        steps: [
          "Go outside and find a quiet place.",
          "Walk slowly and notice the sounds, smells, and sights around you.",
          "Take deep breaths and feel the fresh air.",
        ],
        benefits: [
          "Reduces stress and improves mood.",
          "Encourages mindfulness and awareness.",
          "Connects you with the natural world.",
        ],
      },
      {
        id: 15,
        type: "meditation",
        name: "Starfish Relaxation",
        image: "/starfish.jpeg",
        description: "Use your body like a starfish to relax.",
        steps: [
          "Lie down on your back with your arms and legs spread out like a starfish.",
          "Close your eyes and take deep breaths.",
          "Imagine your body becoming heavy and relaxed.",
        ],
        benefits: [
          "Relaxes the entire body.",
          "Reduces tension and stress.",
          "Helps you feel calm and grounded.",
        ],
      },
  ];

  const handleActivityClick = (activity) => {
    setSelectedActivity(activity);
  };

  return (
    <div className="container mt-5 content">
      <h1 className="text-center mb-4 display-4 text-primary">Exercise and Meditation for Kids</h1>

      <div className="row">
        {/* Activities List */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-lg h-100">
            <div className="card-header bg-primary text-white">
              <h2 className="mb-0">Activities</h2>
            </div>
            <div className="card-body p-0">
              <div className="list-group" style={{ maxHeight: "600px", overflowY: "auto" }}>
                {activities.map((activity) => (
                  <button
                    key={activity.id}
                    className={`list-group-item list-group-item-action ${
                      selectedActivity?.id === activity.id ? "active" : ""
                    }`}
                    onClick={() => handleActivityClick(activity)}
                    style={{ cursor: "pointer" }}
                  >
                    <h5 className="mb-1">{activity.name}</h5>
                    <small className="text-muted">
                      {activity.type === "exercise" ? "🏃‍♂️ Exercise" : "🧘‍♀️ Meditation"}
                    </small>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Details Section */}
        <div className="col-md-8">
          <div className="card shadow-lg h-100">
            <div className="card-header bg-success text-white">
              <h2 className="mb-0">Activity Details</h2>
            </div>
            <div className="card-body">
              {selectedActivity ? (
                <>
                  <h3 className="text-center text-success mb-4">{selectedActivity.name}</h3>
                  <img
  src={selectedActivity.image}
  alt={selectedActivity.name}
  className="img-fluid rounded mb-4 mx-auto d-block"
  loading="lazy"
  style={{ 
    width: 'auto', 
    height: '350px', 
    objectFit: 'contain',
    maxWidth: '100%',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  }}
/>
                  <div className="alert alert-info">
                    <h4 className="alert-heading">📝 Description</h4>
                    <p>{selectedActivity.description}</p>
                  </div>
                  <div className="alert alert-warning">
                    <h4 className="alert-heading">📋 Steps</h4>
                    <ol className="mb-0">
                      {selectedActivity.steps.map((step, index) => (
                        <li key={index} className="my-2">
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="alert alert-success">
                    <h4 className="alert-heading">🌟 Benefits</h4>
                    <ul className="mb-0">
                      {selectedActivity.benefits.map((benefit, index) => (
                        <li key={index} className="my-2">
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                <div className="text-center mt-5">
                  <h4 className="text-muted">🏃‍♂️ Select an activity to get started!</h4>
                  <p className="text-muted mt-3">
                    Learn about fun exercises and calming meditation techniques.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Exercise;