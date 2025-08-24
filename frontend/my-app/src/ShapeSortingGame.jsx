import React, { useState, useEffect } from "react";

const ShapeSortingGame = () => {
  const shapes = [
    { id: 1, type: "circle", color: "#ff4d4d" },
    { id: 2, type: "square", color: "#4d79ff" },
    { id: 3, type: "triangle", color: "#4dff4d" },
    { id: 4, type: "rectangle", color: "#ffa64d" },
    { id: 5, type: "pentagon", color: "#c44dff" },
    { id: 6, type: "hexagon", color: "#4dffff" },
    { id: 7, type: "octagon", color: "#ff4da6" },
    { id: 8, type: "oval", color: "#ffdb4d" },
    { id: 9, type: "star", color: "#ffd700" },
  ];

  const [matchedShapes, setMatchedShapes] = useState([]);
  const [shuffledShapes, setShuffledShapes] = useState([]);

  useEffect(() => {
    setShuffledShapes([...shapes].sort(() => Math.random() - 0.5));
  }, []);

  const handleDragStart = (e, shape) => {
    e.dataTransfer.setData("shapeType", shape.type);
  };

  const handleDrop = (e, shapeType) => {
    const draggedShapeType = e.dataTransfer.getData("shapeType");
    if (draggedShapeType === shapeType) {
      setMatchedShapes((prev) => [...prev, shapeType]);
    }
  };

  const allMatched = matchedShapes.length === shapes.length;

  return (
    <div className="container text-center mt-4 content" style={{ fontFamily: "Comic Sans MS", color: "#333" }}>
      <h2 className="mb-3">Shape Sorting Game 🎨</h2>
      <p className="mb-4">Drag the shape to its matching outline!</p>

      {allMatched && (
        <div className="alert alert-success" role="alert">
          🎉 Congratulations! You've matched all the shapes! 🎉
        </div>
      )}

      <div className="d-flex flex-wrap justify-content-center">
        {shapes.map((shape) => (
          <div
            key={shape.id}
            draggable
            onDragStart={(e) => handleDragStart(e, shape)}
            style={{
              width: "100px",
              height: "100px",
              margin: "10px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor: "grab",
              fontSize: "14px",
              fontWeight: "bold",
              textTransform: "capitalize",
              boxShadow: "3px 3px 10px rgba(0,0,0,0.3)",
              position: "relative",
            }}
          >
            <div style={{ position: "absolute", top: "-20px", left: "50%", transform: "translateX(-50%)", fontSize: "12px" }}>
              {shape.type}
            </div>
            <svg width="100%" height="100%" viewBox="0 0 100 100">
              {shape.type === "circle" && <circle cx="50" cy="50" r="40" fill={shape.color} stroke="black" strokeWidth="4" />} 
              {shape.type === "square" && <rect x="15" y="15" width="70" height="70" fill={shape.color} stroke="black" strokeWidth="4" />} 
              {shape.type === "rectangle" && <rect x="10" y="30" width="80" height="40" fill={shape.color} stroke="black" strokeWidth="4" />} 
              {shape.type === "triangle" && <polygon points="50,10 90,90 10,90" fill={shape.color} stroke="black" strokeWidth="4" />} 
              {shape.type === "pentagon" && <polygon points="50,10 90,40 70,90 30,90 10,40" fill={shape.color} stroke="black" strokeWidth="4" />} 
              {shape.type === "hexagon" && <polygon points="30,10 70,10 90,50 70,90 30,90 10,50" fill={shape.color} stroke="black" strokeWidth="4" />} 
              {shape.type === "octagon" && <polygon points="30,10 70,10 90,30 90,70 70,90 30,90 10,70 10,30" fill={shape.color} stroke="black" strokeWidth="4" />} 
              {shape.type === "oval" && <ellipse cx="50" cy="50" rx="40" ry="25" fill={shape.color} stroke="black" strokeWidth="4" />} 
              {shape.type === "star" && <polygon points="50,10 61,35 98,35 68,57 79,90 50,70 21,90 32,57 2,35 39,35" fill={shape.color} stroke="black" strokeWidth="4" />} 
            </svg>
          </div>
        ))}
      </div>

      <div className="d-flex flex-wrap justify-content-center mt-4">
        {shuffledShapes.map((shape) => (
          <div
            key={shape.type}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => handleDrop(e, shape.type)}
            style={{
              width: "100px",
              height: "100px",
              margin: "20px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
            }}
          >
            <svg width="100%" height="100%" viewBox="0 0 100 100">
              {shape.type === "circle" && <circle cx="50" cy="50" r="40" fill="none" stroke="black" strokeWidth="4" />} 
              {shape.type === "square" && <rect x="15" y="15" width="70" height="70" fill="none" stroke="black" strokeWidth="4" />} 
              {shape.type === "rectangle" && <rect x="10" y="30" width="80" height="40" fill="none" stroke="black" strokeWidth="4" />} 
              {shape.type === "triangle" && <polygon points="50,10 90,90 10,90" fill="none" stroke="black" strokeWidth="4" />} 
              {shape.type === "pentagon" && <polygon points="50,10 90,40 70,90 30,90 10,40" fill="none" stroke="black" strokeWidth="4" />} 
              {shape.type === "hexagon" && <polygon points="30,10 70,10 90,50 70,90 30,90 10,50" fill="none" stroke="black" strokeWidth="4" />} 
              {shape.type === "octagon" && <polygon points="30,10 70,10 90,30 90,70 70,90 30,90 10,70 10,30" fill="none" stroke="black" strokeWidth="4" />}  
              {shape.type === "oval" && <ellipse cx="50" cy="50" rx="40" ry="25" fill="none" stroke="black" strokeWidth="4" />} 
              {shape.type === "star" && <polygon points="50,10 61,35 98,35 68,57 79,90 50,70 21,90 32,57 2,35 39,35" fill="none" stroke="black" strokeWidth="4" />} 
            </svg>
            {matchedShapes.includes(shape.type) && <span style={{ position: "absolute", fontSize: "24px", color: "green" }}>✔️</span>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShapeSortingGame;