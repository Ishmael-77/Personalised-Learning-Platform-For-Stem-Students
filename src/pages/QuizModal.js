import React, { useState } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { doc, updateDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import "./QuizModal.css";

const quizQuestions = [
  "Math", "Physics", "Chemistry", "Biology", "Coding", "Engineering",
  "Curiosity_about_how_nature_works", "Love_for_working_with_computers",
  "Passion_for_building_or_fixing_things", "Interest_in_analyzing_data_or_patterns",
  "Curiosity_about_human_body_and_health", "Excitement_about_future_technologies",
  "Love_for_experiments_and_hands_on_projects", "Motivation_to_create_social_or_environmental_impact",
  "Creativity_Level", "Frustration_Tolerance", "Enjoys_Challenges", "Adaptability"
];

const QuizModal = ({ onClose, setRecommendedCourseList }) => {
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (question, value) => {
    setAnswers({ ...answers, [question]: parseInt(value) });
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const res = await fetch("http://localhost:5000/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(answers),
      });

      const data = await res.json();
      if (Array.isArray(data.recommendations)) {
        const formatted = data.recommendations.map((rec) => ({
          name: rec.field || rec.name,
          icon: <span style={{ fontSize: "2rem" }}>{rec.icon || "📘"}</span>,
          description: data.reasoning || "This field matches your interests.",
          youtube: rec.youtube_links || [],
          course: rec.course_links || [],
        }));

        if (typeof setRecommendedCourseList === "function") {
          setRecommendedCourseList(formatted);
        }

        const user = auth.currentUser;
        if (user) {
          const docRef = doc(db, "users", user.uid);

          const highTraits = Object.entries(answers)
            .filter(([_, score]) => score >= 4)
            .map(([trait]) => trait.replace(/_/g, " "));

          const lowTraits = Object.entries(answers)
            .filter(([_, score]) => score <= 2)
            .map(([trait]) => trait.replace(/_/g, " "));

          const recommendedNames = formatted.map(c => c.name);

          await updateDoc(docRef, {
            preferences: {
              learningStyle: "Self-paced",
              learningGoals: `Explore ${recommendedNames[0] || "STEM"} further`,
              topics: recommendedNames
            },
            skills: {
              strengths: highTraits,
              weaknesses: lowTraits,
              recommendedCourses: recommendedNames
            },
            rawScores: answers // ✅ Store raw trait scores for radar chart
          });
        }

        confetti();
        onClose();
      } else {
        throw new Error("Invalid response format from backend");
      }
    } catch (err) {
      console.error("❌ Error submitting answers:", err);
      alert("Something went wrong. Check your server.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="quiz-modal-overlay">
      <motion.div
        className="quiz-modal"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, type: "spring" }}
      >
        <button className="close-button" onClick={onClose}>
          ×
        </button>
        <h2>Take a Quick Quiz</h2>
        <p className="instructions">Rate each of the following from 1 (low) to 5 (high)</p>
        <div className="question-list">
          {quizQuestions.map((question, idx) => (
            <div key={idx} className="question-block">
              <label>{question.replace(/_/g, " ")}</label>
              <select
                value={answers[question] || ""}
                onChange={(e) => handleChange(question, e.target.value)}
              >
                <option value="">-- Rate --</option>
                {[1, 2, 3, 4, 5].map((val) => (
                  <option key={val} value={val}>
                    {val}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
        <button
          onClick={handleSubmit}
          className="submit-btn"
          disabled={submitting}
        >
          {submitting ? "Submitting..." : "Submit"}
        </button>
      </motion.div>
    </div>
  );
};

export default QuizModal;
