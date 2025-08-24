import React, { useState, useRef } from "react";
import { Button, Alert, Container, Row, Col, Spinner, Card, Tabs, Tab } from "react-bootstrap";
import { FaSmile, FaFrown, FaAngry, FaSurprise, FaCamera, FaMusic, FaPalette } from "react-icons/fa";
import Confetti from 'react-dom-confetti';


const EmotionResponse = ({ emotion }) => {
  const [currentActivity, setCurrentActivity] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const emotionActivities = {
    happy: {
      title: "🎉 Celebration Time!",
      activities: [
        {
          title: "Dance Party!",
          content: (
            <div>
              <h5>Let's dance to happy music!</h5>
              <Button 
                variant="success" 
                onClick={() => window.open('https://youtu.be/M6LoRZsHMSs?si=u0O8riFG0gr-Q1TU')}
              >
                <FaMusic /> Play Happy Song
              </Button>
            </div>
          )
        },
        {
          title: "Joke Time",
          content: (
            <div>
              <h5>What do you call a dinosaur that is sleeping?</h5>
              <p>A dino-snore! 😄</p>
            </div>
          )
        }
      ]
    },
    sad: {
      title: "☁️ Let's Brighten Your Day!",
      activities: [
        {
          title: "Virtual Hug",
          content: (
            <div>
              <h5>Here's a big warm hug from us! 🤗</h5>
              <Button variant="info" onClick={() => setShowConfetti(true)}>
                Send Hug Back
              </Button>
              <Confetti active={showConfetti} config={{ elementCount: 100, spread: 90 }} />
            </div>
          )
        },
        {
          title: "Drawing Time",
          content: (
            <div>
              <h5>Draw a happy sun with us!</h5>
              <div style={{ fontSize: '2rem' }}>
                ☀️ ← Like this!
              </div>
              <Button variant="warning" onClick={() => window.open('https://sketch.io/sketchpad/')}>
                <FaPalette /> Open Drawing Pad
              </Button>
            </div>
          )
        }
      ]
    },
    surprise: {
      title: "✨ Surprise Time!",
      activities: [
        {
          title: "Magic Trick",
          content: (
            <div>
              <h5>Watch this amazing magic trick!</h5>
              <Button 
                variant="danger" 
                onClick={() => window.open('https://youtu.be/gwDczyhQjNc?si=_b6IBv5WnFtBMo33')}
              >
                🎩 Reveal Magic
              </Button>
            </div>
          )
        },
        {
          title: "Fun Fact",
          content: (
            <div>
              <h5>Did you know?</h5>
              <p>Octopuses have three hearts! 🐙</p>
            </div>
          )
        }
      ]
    },
    angry: {
      title: "🧘 Calm Zone",
      activities: [
        {
          title: "Breathing Exercise",
          content: (
            <div>
              <h5>Let's breathe together:</h5>
              <div className="breathing-animation" 
                   style={{
                     width: '100px',
                     height: '100px',
                     backgroundColor: '#4CAF50',
                     borderRadius: '50%',
                     margin: '20px auto',
                     animation: 'pulse 2s infinite'
                   }}>
              </div>
              <p>Breathe in... Breathe out...</p>
            </div>
          )
        },
        {
          title: "Silly Faces",
          content: (
            <div>
              <h5>Make the silliest face you can! 😜</h5>
              <div style={{ fontSize: '2rem' }}>
                😝 🤪 🥴
              </div>
            </div>
          )
        }
      ]
    },
    fear: {
      title: "🛡️ Brave Zone",
      activities: [
        {
          title: "Safe Space",
          content: (
            <div>
              <h5>Let's create a cozy safe space! 🏰</h5>
              <div style={{ fontSize: '2rem' }}>🌈✨</div>
              <Button 
                variant="info" 
                onClick={() => window.open('https://youtu.be/Nv07q-SFgNc?si=C6IJNbutXpxJWHp0')}
              >
                <FaMusic /> Play Calming Sounds
              </Button>
            </div>
          )
        },
        {
          title: "Superhero Pose",
          content: (
            <div>
              <h5>Stand like a superhero to feel brave! 💪</h5>
              <div style={{ fontSize: '2rem' }}>
                🦸♀️🦸♂️
              </div>
              <p>Hands on hips, chest out, big smile!</p>
            </div>
          )
        }
      ]
    },
    neutral: {
      title: "🎨 Let's Get Creative!",
      activities: [
        {
          title: "Color Time",
          content: (
            <div>
              <h5>Draw your favorite magical creature! 🦄</h5>
              <Button 
                variant="warning" 
                onClick={() => window.open('https://sketch.io/sketchpad/')}
              >
                <FaPalette /> Open Drawing Pad
              </Button>
            </div>
          )
        },
        {
          title: "Fun Game",
          content: (
            <div>
              <h5>Find 3 red things around you! 🔴</h5>
              <div style={{ fontSize: '2rem' }}>
                👀 🪑 🍎
              </div>
              <p>Ready... Set... GO!</p>
            </div>
          )
        }
      ]
    },
  };

  if (!emotion || !emotionActivities[emotion]) return null;

  return (
    <Card className="mt-4 shadow-lg" bg="light">
      <Card.Header className="text-primary fw-bold">
        {emotionActivities[emotion]?.title || "Let's Play!"}
      </Card.Header>
      <Card.Body>
        {emotionActivities[emotion] ? (
          <Tabs
            activeKey={currentActivity}
            onSelect={(k) => setCurrentActivity(k)}
            className="mb-3"
          >
            {emotionActivities[emotion].activities.map((activity, index) => (
              <Tab 
                key={index}
                eventKey={index}
                title={activity.title}
              >
                <div className="p-3">
                  {activity.content}
                </div>
              </Tab>
            ))}
          </Tabs>
        ) : (
          <div className="p-3">
            <h5>Let's have some fun!</h5>
            <Button 
              variant="primary" 
              onClick={() => window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ')}
            >
              <FaMusic /> Play Happy Song
            </Button>
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

const EmotionRecognition = () => {
  const videoRef = useRef(null);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [emotion, setEmotion] = useState(null);
  const [funFact, setFunFact] = useState(null);
  const [additionalInfo, setAdditionalInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imageWithLandmarks, setImageWithLandmarks] = useState(null);

  const emotionFacts = {
    happy: "Smiling boosts your mood and reduces stress!",
    sad: "Feeling sad? Watching your favorite cartoon can help!",
    angry: "Take a deep breath—calmness is powerful!",
    surprise: "Surprise keeps life exciting!",
    neutral: "It's okay to relax and feel neutral sometimes.",
    fear: "Being brave doesn't mean you're never scared - it means you try anyway!",
  };

  const startVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      videoRef.current.play();
      setIsCameraOn(true);
    } catch (error) {
      console.error("Unable to access the camera", error);
    }
  };

  const stopVideo = () => {
    const stream = videoRef.current.srcObject;
    if (stream) {
      const tracks = stream.getTracks();
      tracks.forEach((track) => track.stop());
    }
    setIsCameraOn(false);
  };

  const captureAndDetectEmotion = async () => {
    if (!videoRef.current) return;
    setLoading(true);
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const imageBlob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg"));
    const formData = new FormData();
    formData.append("image", imageBlob);

    try {
      const response = await fetch("https://ac33-34-106-210-38.ngrok-free.app/detect_emotion", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (data.error) {
        console.error("Error:", data.error);
        setEmotion("Error detecting emotion.");
      } else {
        const detectedEmotion = data.emotion;
        setEmotion(detectedEmotion);
        setFunFact(emotionFacts[detectedEmotion] || "No fun fact available.");
        setImageWithLandmarks(data.image_with_landmarks);
        const fullPrompt = `${detectedEmotion} emotion detected. Provide fun and engaging info related to this emotion for kids.`;
        const geminiResponse = await fetch("http://localhost:5000/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: fullPrompt }),
        });
        const geminiData = await geminiResponse.json();
        setAdditionalInfo(geminiData.reply || "No additional info available.");
      }
    } catch (error) {
      console.error("Error sending image to backend:", error);
      setEmotion("Error detecting emotion.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="mt-5 text-center content">
      <h2 className="mb-4 text-primary">🎭 Emotion Recognition for Kids 🎭</h2>
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="p-3 shadow-lg">
            <div className="video-container border rounded bg-light p-3">
              <video ref={videoRef} autoPlay muted className="w-100 rounded" style={{ maxHeight: "300px" }} />
            </div>
            <div className="mt-3">
              {!isCameraOn ? (
                <Button variant="primary" onClick={startVideo} className="me-2">
                  <FaCamera /> Start Camera
                </Button>
              ) : (
                <>
                  <Button variant="danger" onClick={stopVideo} className="me-2">
                    ❌ Stop Camera
                  </Button>
                  <Button variant="success" onClick={captureAndDetectEmotion}>
                    🎭 Detect Emotion
                  </Button>
                </>
              )}
            </div>
          </Card>
          {loading && <Spinner animation="border" role="status" className="mt-3 text-warning" />} 
          {emotion && (
  <>
    <Alert 
      variant="info" 
      className="mt-4 shadow-lg rounded-lg border-0 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9f5ff 100%)',
        borderLeft: '4px solid #17a2b8'
      }}
    >
      <div className="d-flex align-items-center mb-3">
        <i className="fas fa-heartbeat me-3" style={{ fontSize: '2rem', color: '#17a2b8' }}></i>
        <h4 className="text-uppercase fw-bold mb-0" style={{ letterSpacing: '1px', color: '#2c3e50' }}>
          Detected Emotion: <span style={{ color: '#e83e8c' }}>{emotion}</span>
        </h4>
      </div>
      
      <div className="bg-white p-3 rounded mb-2" style={{ borderLeft: '3px solid #6f42c1' }}>
        <p className="fs-5 mb-0 fst-italic" style={{ color: '#6c757d' }}>
          "{funFact}"
        </p>
      </div>
      
      {additionalInfo && (
        <div className="mt-3 p-2 bg-light rounded" style={{ borderLeft: '3px solid #ffc107' }}>
          <p className="text-muted mb-0 small">
            <i className="fas fa-info-circle me-2"></i>
            {additionalInfo}
          </p>
        </div>
      )}
    </Alert>
    
    <EmotionResponse emotion={emotion} />
  </>
)}
        </Col>
      </Row>
    </Container>
  );
};

export default EmotionRecognition;
