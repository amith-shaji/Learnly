import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const SignUp = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  const handleSignUp = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const user = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      age: formData.get("age"),
    };

    try {
      // Step 1: Send OTP
      if (!otpSent) {
        const response = await fetch("http://localhost:5000/api/auth/send-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: user.email }),
        });

        if (!response.ok) {
          const data = await response.json();
          setError(data.message || "Failed to send OTP.");
          return;
        }

        setOtpSent(true);
        setError('');
        return;
      }

      // Step 2: Verify OTP and complete signup
      const verifyResponse = await fetch("http://localhost:5000/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...user, otp }),
      });

      if (!verifyResponse.ok) {
        const data = await verifyResponse.json();
        setError(data.message || "OTP verification failed.");
        return;
      }

      navigate("/signin");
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
        <h1 className="text-center mb-3" style={{ fontFamily: 'Comic Sans MS, sans-serif' }}>Welcome to FunLearn!</h1>
        <h2 className="text-center mb-4" style={{ fontSize: '1.5rem' }}>Sign Up to Start Learning</h2>

        {error && <div className="alert alert-danger text-center">{error}</div>}

        <form onSubmit={handleSignUp}>
          <div className="mb-3">
            <label className="form-label" style={{ fontSize: '1.2rem' }}>Name</label>
            <input type="text" className="form-control" name="name" placeholder="Enter your name" required style={{ borderRadius: '10px', padding: '10px', fontSize: '1rem' }} />
          </div>
          <div className="mb-3">
            <label className="form-label" style={{ fontSize: '1.2rem' }}>Email</label>
            <input type="email" className="form-control" name="email" placeholder="Enter your email" required style={{ borderRadius: '10px', padding: '10px', fontSize: '1rem' }} />
          </div>
          <div className="mb-3">
            <label className="form-label" style={{ fontSize: '1.2rem' }}>Age</label>
            <input type="number" className="form-control" name="age" placeholder="Enter your age" required style={{ borderRadius: '10px', padding: '10px', fontSize: '1rem' }} />
          </div>
          <div className="mb-3">
            <label className="form-label" style={{ fontSize: '1.2rem' }}>Password</label>
            <input type="password" className="form-control" name="password" placeholder="Enter your password" required style={{ borderRadius: '10px', padding: '10px', fontSize: '1rem' }} />
          </div>
          {otpSent && (
            <div className="mb-3">
              <label className="form-label" style={{ fontSize: '1.2rem' }}>OTP</label>
              <input type="text" className="form-control" placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} required style={{ borderRadius: '10px', padding: '10px', fontSize: '1rem' }} />
            </div>
          )}
          <div className="d-flex justify-content-between align-items-center mt-4">
            <button type="submit" className="btn btn-primary" style={{ backgroundColor: '#4CAF50', color: '#fff', borderRadius: '10px', padding: '10px 20px', fontSize: '1rem', fontWeight: 'bold' }}>
              {otpSent ? "Verify OTP" : "Sign Up"}
            </button>
            <Link className="link-primary" to="/signin" style={{ color: '#007BFF', fontSize: '1.1rem', textDecoration: 'none', fontWeight: 'bold' }}>Already have an account? Log In</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;