import React from "react";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaTimes } from "react-icons/fa";
import "./Stylepage.css";

const CourseModal = ({ course, onClose }) => {
  if (!course) return null;

  const {
    icon,
    name,
    description,
    youtube = [],
    course: courseLinks = [],
  } = course;

  return (
    <div className="modal-overlay">
      <motion.div
        className="modal-content"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.3 }}
      >
        <button className="modal-close" onClick={onClose}>
          <FaTimes />
        </button>
        <div className="modal-header">
          <div className="modal-icon">{icon}</div>
          <h2 className="modal-title">{name}</h2>
        </div>
        <p className="modal-description">{description}</p>

        {courseLinks.length > 0 && (
          <>
            <h3>📚 Online Courses</h3>
            <div className="tag-list">
              {courseLinks.map((url, idx) => (
                <a
                  key={idx}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tag course-tag"
                >
                  Course {idx + 1} <FaExternalLinkAlt />
                </a>
              ))}
            </div>
          </>
        )}

        {youtube.length > 0 && (
          <>
            <h3>🎥 YouTube Tutorials</h3>
            <div className="tag-list">
              {youtube.map((url, idx) => (
                <a
                  key={idx}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tag youtube-tag"
                >
                  Watch {idx + 1} <FaExternalLinkAlt />
                </a>
              ))}
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default CourseModal;
