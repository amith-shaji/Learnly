import React, { useState, useEffect} from 'react';
import './Login.css';
const Report = () => {
    const [user,setUser]=useState("");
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
    })
  const userData = {
    name: user.name,
    progress: {
      games: 80, // Percentage completed
      handwritingRecognition: 65,
      emotionRecognition: 90,
      educationalResources: 50,
      objectDetection: 75,
    },
    interactions: {
      games: 15, // Number of interactions
      handwritingRecognition: 10,
      emotionRecognition: 20,
      educationalResources: 8,
      objectDetection: 12,
    },
  };

  return (
    <div className="container content mt-5">
      <h1 className="text-center mb-4">{userData.name}'s Progress Report</h1>
      <div className="card shadow">
        <div className="card-body">
          <table className="table table-hover">
            <thead>
              <tr>
                <th scope="col">Activity</th>
                <th scope="col">Progress</th>
                <th scope="col">Interactions</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(userData.progress).map(([activity, progress]) => (
                <tr key={activity}>
                  <td>{activity.replace(/([A-Z])/g, ' $1').toUpperCase()}</td>
                  <td>
                    <div className="progress">
                      <div
                        className="progress-bar"
                        role="progressbar"
                        style={{ width: `${progress}%` }}
                        aria-valuenow={progress}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      >
                        {progress}%
                      </div>
                    </div>
                  </td>
                  <td>{userData.interactions[activity]}</td>
                  <td>
                    {progress >= 80 ? (
                      <span className="badge bg-success">Excellent</span>
                    ) : progress >= 50 ? (
                      <span className="badge bg-warning">Good</span>
                    ) : (
                      <span className="badge bg-danger">Needs Improvement</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Report;