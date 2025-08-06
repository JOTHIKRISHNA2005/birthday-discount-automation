import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import "./App.css";

const gifts = [
  "Discount Coupon",
  "Discount in Starbucks",
  "Gift Card",
  "10% Discount in BookMyShow",
  "Extra Reward Points",
  "Shopping Voucher",
  "Exclusive Deal",
  "Mystery Prize",
];

const colors = ["#FF5733" , "#FFC300", "#28A745", "#17A2B8", "#6F42C1", "#DC3545", "#FD7E14", "#20C997"];

const App = () => {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [birthday, setBirthday] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [daysLeft, setDaysLeft] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [selectedPrize, setSelectedPrize] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("user"));
    if (loggedInUser) {
      setUser(loggedInUser);
    }
  }, []);

  const handleAuth = () => {
    if (isSignUp) {
      localStorage.setItem("user", JSON.stringify({ username, email, phone, password }));
      setUser({ username });
    } else {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      if (storedUser && storedUser.username === username && storedUser.password === password) {
        setUser({ username });
      } else {
        alert("Invalid username or password!");
      }
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const confirmBirthday = () => {
    if (!birthday) {
      alert("Please enter your birthday first!");
      return;
    }
    setIsConfirmed(true);

    const today = new Date();
    const birthDate = new Date(birthday);
    birthDate.setFullYear(today.getFullYear());

    if (birthDate.getDate() === today.getDate() && birthDate.getMonth() === today.getMonth()) {
      setDaysLeft(0);
    } else {
      const diffTime = birthDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDaysLeft(diffDays > 0 ? diffDays : 365 + diffDays);
    }
  };

  const spinWheel = () => {
    setSpinning(true);
    const randomIndex = Math.floor(Math.random() * gifts.length);
    const newRotation = rotation + 1800 + randomIndex * (360 / gifts.length);
    setRotation(newRotation);

    setTimeout(() => {
      setSelectedPrize(gifts[randomIndex]);
      setSpinning(false);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }, 3000);
  };

  return (
    <div className="container">
      {showConfetti && <Confetti />}

      {user ? (
        <>
          <h1>Welcome, {user.username}! 🎂</h1>
          <button onClick={logout} className="logout-button">Logout</button>
          
          {!isConfirmed ? (
            <>
              <input type="date" onChange={(e) => setBirthday(e.target.value)} className="date-input" />
              <button onClick={confirmBirthday} className="confirm-button">Confirm Birthday</button>
            </>
          ) : (
            <>
              {daysLeft === 0 ? (
                <>
                  <div className="wheel-container">
                    <motion.div
                      className="wheel"
                      animate={{ rotate: spinning ? rotation : rotation }}
                      transition={{ duration: 3, ease: "easeOut" }}
                    >
                      {colors.map((color, index) => (
                        <div
                          key={index}
                          className="wheel-segment"
                          style={{
                            transform: `rotate(${index * (360 / colors.length)}deg)`,
                            backgroundColor: color,
                          }}
                        />
                      ))}
                      <div className="wheel-center"></div>
                    </motion.div>
                    <div className="pointer">▼</div>
                  </div>

                  <button onClick={spinWheel} disabled={spinning} className="spin-button">
                    {spinning ? "Spinning..." : "Spin the Wheel!"}
                  </button>
                </>
              ) : (
                <p className="countdown">Your birthday is in {daysLeft} days! ⏳</p>
              )}

              {selectedPrize && <p className="result">You won: {selectedPrize} 🎁</p>}
            </>
          )}
        </>
      ) : (
        <div className="auth-container">
          <h2>{isSignUp ? "Sign Up" : "Login"}</h2>
          {isSignUp && (
            <>
              <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
              <input type="tel" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </>
          )}
          <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button onClick={handleAuth} className="auth-button">
            {isSignUp ? "Sign Up" : "Login"}
          </button>
          <p onClick={() => setIsSignUp(!isSignUp)} className="toggle-auth">
            {isSignUp ? "Already have an account? Login" : "Don't have an account? Sign Up"}
          </p>
        </div>
      )}
    </div>
  );
};

export default App;