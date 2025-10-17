import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { auth, db, googleProvider } from "./firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import "./Signup.css";

const generateUsername = async (firstName, lastName) => {
  const base = `${firstName.toLowerCase()}${lastName.toLowerCase()}`;
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `${base}${randomNum}`;
};

const SignupPage = () => {
  const navigate = useNavigate();

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const firstName = formData.get("firstName");
    const lastName = formData.get("lastName");
    const email = formData.get("email");
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      const username = await generateUsername(firstName, lastName);

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        email: user.email,
        displayName: `${firstName} ${lastName}`,
        username,
        preferences: {},
        skills: {},
      });

      navigate("/dashboard");
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        setShowModal(true);
      } else {
        setErrorMessage("Signup failed: " + error.message);
      }
    }
  };

  const handleGoogleSignup = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      const userDocRef = doc(db, "users", user.uid);
      const userSnapshot = await getDoc(userDocRef);

      if (!userSnapshot.exists()) {
        const displayName = user.displayName || "User";
        const [firstName, lastName] = displayName.split(" ");
        const username = await generateUsername(firstName || "user", lastName || "");

        await setDoc(userDocRef, {
          uid: user.uid,
          email: user.email,
          displayName,
          username,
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
    <div className="signup-container">
      <div className="signup-card">
        <img src="/mind-elevate.png" alt="STEM Logo" className="login-logo" />
        <h1><span className="gradient-text">MindElevate</span></h1>
        <p>Create Account</p>

        {errorMessage && <div className="signup-error">{errorMessage}</div>}

        <form className="signup-form" onSubmit={handleSignup}>
          <input type="text" name="firstName" placeholder="First Name" className="signup-input" required />
          <input type="text" name="lastName" placeholder="Last Name" className="signup-input" required />
          <input type="email" name="email" placeholder="Email" className="signup-input" required />

          <div className="password-container">
            <input type={passwordVisible ? "text" : "password"} name="password" placeholder="Password" className="signup-input" required />
            <button type="button" onClick={() => setPasswordVisible(!passwordVisible)} className="password-toggle">
              {passwordVisible ? "Hide" : "Show"}
            </button>
          </div>

          <div className="password-container">
            <input type={confirmPasswordVisible ? "text" : "password"} name="confirmPassword" placeholder="Confirm Password" className="signup-input" required />
            <button type="button" onClick={() => setConfirmPasswordVisible(!confirmPasswordVisible)} className="password-toggle">
              {confirmPasswordVisible ? "Hide" : "Show"}
            </button>
          </div>

          <button type="submit" className="signup-button">Sign Up</button>
        </form>

        <button onClick={handleGoogleSignup} className="google-button">
          Continue with Google
        </button>

        <div className="signup-footer">
          <p>Already have an account? <Link to="/login">Log In</Link></p>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Email Already in Use</h3>
            <p>This email is already associated with an account.</p>
            <button onClick={() => navigate("/login")} className="modal-button">
              Go to Login
            </button>
            <button onClick={() => setShowModal(false)} className="modal-close">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SignupPage;
