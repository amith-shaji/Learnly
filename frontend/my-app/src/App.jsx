import logo from './logo.svg';
import './App.css';
import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link, Navigate } from 'react-router-dom';
import SignIn from './SignIn';
import SignUp from './SignUp';
import Home from './Home';
import Knowledge from './Knowledge';

function App() {
  return (
    <Router>
        <div className="container">
          <Routes>
            <Route path="/signup" element={<SignUp />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/" element={<Navigate to="/signup" />} />
            <Route path="/home/*" element={<Home />}/>
          </Routes>
        </div>
    </Router>
  );
}

export default App;
