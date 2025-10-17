import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, db, googleProvider } from "./firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import "./Login.css";

const LoginPage = () => {
  const navigate = useNavigate();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    const email = e.target[0].value;
    const password = e.target[1].value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      setErrorMessage(""); // Clear previous error
      navigate("/dashboard");
    } catch (error) {
      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/user-not-found" ||
        error.code === "auth/wrong-password"
      ) {
        setErrorMessage("Incorrect email or password.");
      } else {
        setErrorMessage("Login failed: " + error.message);
      }
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      const userDocRef = doc(db, "users", user.uid);
      const userSnapshot = await getDoc(userDocRef);
      if (!userSnapshot.exists()) {
        await setDoc(userDocRef, {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName || "",
          preferences: {},
          skills: {},
        });
      }

      navigate("/dashboard");
    } catch (error) {
      setErrorMessage("Google sign-in failed: " + error.message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
      <img src="/mind-elevate.png" alt="MindElevate Logo" className="login-logo" />

      <h1><span className="gradient-text">MindElevate</span></h1>
      <p className="login-subtitle">Log in to your STEM dashboard</p>

        {/* Error message display */}
        {errorMessage && <div className="error-message">{errorMessage}</div>}

        <form className="login-form" onSubmit={handleLogin}>
          <input type="email" placeholder="Email" className="login-input" required />

          <div className="password-container">
            <input
              type={passwordVisible ? "text" : "password"}
              placeholder="Password"
              className="login-input"
              required
            />
            <button
              type="button"
              onClick={() => setPasswordVisible(!passwordVisible)}
              className="password-toggle"
            >
              {passwordVisible ? "Hide" : "Show"}
            </button>
          </div>

          <button type="submit" className="login-button">Log In</button>
        </form>

        <button onClick={handleGoogleSignIn} className="google-button">
          Continue with Google
        </button>

        <div className="login-footer">
          <p>New here? <Link to="/signup">Create an account</Link></p>
          
          {/* Forgot password link redirects to ResetPasswordPage */}
          <p>
            <Link to="/forgot-password">Forgot Password?</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
