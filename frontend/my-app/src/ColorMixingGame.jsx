import React, { useState } from "react";

const ColorMixingGame = () => {
  const [mixedColor, setMixedColor] = useState("");
  const [selectedColors, setSelectedColors] = useState([]);
  const [alertMessage, setAlertMessage] = useState("");

  const mixColors = (color1, color2) => {
    const combinations = {
      "red-blue": "purple",
      "blue-red": "purple",
      "red-yellow": "orange",
      "yellow-red": "orange",
      "blue-yellow": "green",
      "yellow-blue": "green",
    };

    const resultColor = combinations[`${color1}-${color2}`] || "gray";
    setMixedColor(resultColor);
    setAlertMessage(`You mixed ${color1} and ${color2}, and the result is ${resultColor}!`);
  };

  const handleColorSelection = (color) => {
    if (selectedColors.length < 1) {
      setSelectedColors([color]);
    } else {
      mixColors(selectedColors[0], color);
      setSelectedColors([]);
    }
  };
  

  return (
    <div className="container text-center mt-5 content">
      <h2 className="mb-3">🎨 Color Mixing Game</h2>
      <p className="text-muted">Select two colors to mix and discover the result!</p>

      <div className="d-flex justify-content-center my-4">
        {["red", "blue", "yellow"].map((color) => (
          <button
            key={color}
            className="color-btn"
            style={{ backgroundColor: color }}
            onClick={() => handleColorSelection(color)}
          ></button>
        ))}
      </div>

      <div className="my-4">
        <h4>Mixed Color:</h4>
        <div className="mixed-color-box" style={{ backgroundColor: mixedColor }}></div>
      </div>

      {mixedColor && (
        <button className="btn btn-dark mt-3" onClick={() => {
          setMixedColor("");
          setSelectedColors([]);
          setAlertMessage("");
        }}>Reset</button>
      )}

      {alertMessage && (
        <div className="alert alert-info mt-3 fade show">{alertMessage}</div>
      )}

      <style>
        {`
          .color-btn {
            width: 100px;
            height: 100px;
            border: none;
            border-radius: 50%;
            margin: 0 15px;
            transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
          }
          .color-btn:hover {
            transform: scale(1.1);
            box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.3);
          }
          .mixed-color-box {
            width: 120px;
            height: 120px;
            border-radius: 50%;
            margin: 20px auto;
            border: 3px solid #ccc;
            transition: background-color 0.5s ease-in-out;
          }
        `}
      </style>
    </div>
  );
};

export default ColorMixingGame;
