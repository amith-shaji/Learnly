import React, { useState, useEffect, useRef } from "react";
import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./Profile.css"; // Custom CSS for styles

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [dateTime, setDateTime] = useState(new Date());
  const hasSpoken = useRef(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error("Error parsing user data:", error);
      }
    }

    // Update the date & time every second
    const interval = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleClick = () => {
    navigate("/home/learning-paths");
  };

  return (
    <div className="profile-container">
      <Card className="profile-card">
        <Card.Img
          variant="top"
          src="https://via.placeholder.com/200"
          className="profile-avatar"
        />
        <Card.Body>
          <Card.Title className="profile-title">
            🎉 Hello, {user?.name || "Kiddo"}! 🎈
          </Card.Title>
          <Card.Text className="profile-text">
            📧 Email: {user?.email || "Not Available"}
          </Card.Text>
          <Card.Text className="profile-date">
            📅 {dateTime.toLocaleDateString()} 🕰 {dateTime.toLocaleTimeString()}
          </Card.Text>
          <Button className="profile-button" onClick={handleClick}>
            🚀 Start Learning!
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Profile;
