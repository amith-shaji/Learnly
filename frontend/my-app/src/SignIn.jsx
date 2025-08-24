import React, { useState, useEffect} from 'react';
import { Link, useNavigate } from 'react-router-dom';

const SignIn = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [voicesLoaded, setVoicesLoaded] = useState(false);

  const handleSignIn = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const user = {
      email: formData.get("email"),
      password: formData.get("password"),
    };

    try {
      const response = await fetch("http://localhost:5000/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      let data;
      try {
        data = await response.json();
      } catch {
        throw new Error("Server Error");
      }

      if (!response.ok) {
        setError(data.message || "Signin failed. Please try again.");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      const storedUser = localStorage.getItem('user');
      const parsedUser = JSON.parse(storedUser);
      const welcomeMessage = `Hi there, ${parsedUser.name}! Ready for today's advenTure?`;
      if ('speechSynthesis' in window) {
          const synth = window.speechSynthesis;
          const utterance = new SpeechSynthesisUtterance(welcomeMessage);
            synth.speak(utterance);
      } else {
          alert("Text-to-speech is not supported in your browser.");
      }
      navigate("/home/profile");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ height: '100vh', background: '#F2F8FF' }}>
      <div className="card col-md-6 p-4 shadow-lg" style={{ borderRadius: '20px', background: '#FFF', color: '#333' }}>
        <div className="text-center mb-4">
          <img src="https://cdn-icons-png.flaticon.com/512/1998/1998649.png" alt="Mascot" style={{ width: '100px', height: '100px' }} />
        </div>
        <h1 className="text-center mb-3" style={{ fontFamily: 'Comic Sans MS, sans-serif' }}>Welcome Back to FunLearn!</h1>
        <h2 className="text-center mb-4" style={{ fontSize: '1.5rem' }}>Sign In to Continue</h2>

        {error && <div className="alert alert-danger text-center">{error}</div>}

        <form onSubmit={handleSignIn}>
          <div className="mb-3">
            <label className="form-label" style={{ fontSize: '1.2rem' }}>Email</label>
            <input type="email" className="form-control" name="email" placeholder="Enter your email" required style={{ borderRadius: '10px', padding: '10px', fontSize: '1rem' }} />
          </div>
          <div className="mb-3">
            <label className="form-label" style={{ fontSize: '1.2rem' }}>Password</label>
            <input type="password" className="form-control" name="password" placeholder="Enter your password" required style={{ borderRadius: '10px', padding: '10px', fontSize: '1rem' }} />
          </div>
          <div className="d-flex justify-content-between align-items-center mt-4">
            <button type="submit" className="btn btn-primary" style={{ backgroundColor: '#4CAF50', color: '#fff', borderRadius: '10px', padding: '10px 20px', fontSize: '1rem', fontWeight: 'bold' }}>Sign In</button>
            <Link className="link-primary" to="/signup" style={{ color: '#007BFF', fontSize: '1.1rem', textDecoration: 'none', fontWeight: 'bold' }}>Don't have an account? Sign Up</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignIn;
