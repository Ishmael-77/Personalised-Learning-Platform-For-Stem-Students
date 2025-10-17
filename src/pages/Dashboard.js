// Dashboard.js
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import {
  FaSignOutAlt,
  FaBrain,
  FaChartBar,
  FaLock,
  FaRobot,
  FaCloud,
  FaMicrochip,
  FaEquals,
} from "react-icons/fa";
import Stylepage from "./Stylepage";
import QuizModal from "./QuizModal";
import logo from "../assets/mind-elevate.png";
import "./Dashboard.css";

const fallbackCourses = [
  {
    name: "Neuroscience",
    icon: <FaBrain />,
    description:
      "Neuroscience explores the structure and function of the nervous system and brain.",
    links: [
      { name: "Coursera", url: "https://www.coursera.org/courses?query=neuroscience" },
      { name: "edX", url: "https://www.edx.org/learn/neuroscience" },
    ],
  },
  {
    name: "Data Analytics",
    icon: <FaChartBar />,
    description:
      "Data Analytics involves examining data sets to draw conclusions about the information they contain.",
    links: [
      { name: "Coursera", url: "https://www.coursera.org/browse/data-science/data-analysis" },
      { name: "edX", url: "https://www.edx.org/learn/data-analytics" },
    ],
  },
  {
    name: "Cyber Security",
    icon: <FaLock />,
    description:
      "Cyber Security focuses on protecting systems, networks, and programs from digital attacks.",
    links: [
      { name: "Coursera", url: "https://www.coursera.org/courses?query=cybersecurity" },
      { name: "edX", url: "https://www.edx.org/learn/cybersecurity" },
    ],
  },
  {
    name: "Robotics",
    icon: <FaRobot />,
    description:
      "Robotics is the intersection of science, engineering and technology that produces machines, called robots.",
    links: [
      { name: "Coursera", url: "https://www.coursera.org/courses?query=robotics" },
      { name: "edX", url: "https://www.edx.org/learn/robotics" },
    ],
  },
  {
    name: "Cloud Computing",
    icon: <FaCloud />,
    description:
      "Cloud Computing is the delivery of different services through the Internet, including data storage, servers, databases, networking, and software.",
    links: [
      { name: "Coursera", url: "https://www.coursera.org/browse/information-technology/cloud-computing" },
      { name: "edX", url: "https://www.edx.org/learn/cloud-computing" },
    ],
  },
  {
    name: "Artificial Intelligence",
    icon: <FaMicrochip />,
    description:
      "Artificial Intelligence is the simulation of human intelligence processes by machines, especially computer systems.",
    links: [
      { name: "Coursera", url: "https://www.coursera.org/courses?query=artificial%20intelligence" },
      { name: "edX", url: "https://www.edx.org/learn/artificial-intelligence" },
    ],
  },
  {
    name: "Statistics",
    icon: <FaEquals />,
    description:
      "Statistics is the science concerned with developing and studying methods for collecting, analyzing, interpreting and presenting empirical data.",
    links: [
      { name: "Coursera", url: "https://www.coursera.org/courses?query=statistics" },
      { name: "edX", url: "https://www.edx.org/learn/statistics" },
    ],
  },
];

const universities = [
  {
    name: "Kwame Nkrumah University of Science and Technology",
    logo: "/knust-logo.png",
    url: "https://www.knust.edu.gh/",
  },
  {
    name: "University of Cape Coast",
    logo: "/ucc-logo.png",
    url: "https://www.ucc.edu.gh/",
  },
  {
    name: "University of Developmental Studies",
    logo: "/uds-logo.jpg",
    url: "https://www.uds.edu.gh/",
  },
  {
    name: "University of Ghana",
    logo: "/ug-logo.jpg",
    url: "https://www.ug.edu.gh/",
  },
  {
    name: "University of Mines and Technology",
    logo: "/umat-logo.jpg",
    url: "https://www.umat.edu.gh/",
  },
  {
    name: "University of Professional Studies",
    logo: "/upsa-logo.jpg",
    url: "https://upsa.edu.gh/",
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [recommendedCourses, setRecommendedCourses] = useState([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setUsername(data.username || "User");

          const courseNames = data.skills?.recommendedCourses || [];

          if (courseNames.length > 0) {
            try {
              const res = await fetch("http://localhost:5000/resources", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({ topics: courseNames }),
              });

              const fetched = await res.json();

              const formatted = fetched.resources.map((item) => ({
                name: item.field,
                icon: <span style={{ fontSize: "2rem" }}>📘</span>,
                description: "This field matches your interests.",
                youtube: item.youtube_links || [],
                course: item.course_links || [],
              }));

              setRecommendedCourses(formatted);
            } catch (err) {
              console.error("❌ Error fetching course links:", err);
            }
          }
        }
      } else {
        navigate("/login");
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      {/* TOP NAVBAR */}
      <header className="top-navbar">
        <div className="logo-section">
          <img src={logo} alt="MindElevate Logo" className="site-logo" />
          <h2><span className="gradient-text">MindElevate</span></h2>
        </div>
       <div className="user-section">
  <Link to="/profile" className="profile-btn">Profile</Link>
  <button className="logout-btn" onClick={handleLogout}>
    <FaSignOutAlt /> Logout
  </button>
</div>
      </header>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <section className="greeting">
          <h1>👋 Hey {username}</h1>
          <p>Sharpen your skills with courses that match your interest.</p>
          <div className="quiz-bar" onClick={() => setShowQuiz(true)}>
            Take a quiz to personalize your learning →
          </div>
        </section>

        {recommendedCourses.length > 0 && (
          <section className="recommendation-section">
            <h2>🎯 Based on your quiz, we recommend:</h2>
            <div className="course-grid">
              {recommendedCourses.map((course, idx) => (
                <div
                  key={idx}
                  className="course-card"
                  onClick={() => setSelectedCourse(course)}
                  style={{ cursor: "pointer", background: "#f9f9f9" }}
                >
                  <div className="course-icon">{course.icon}</div>
                  <div className="course-name">{course.name}</div>
                  <p>{course.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="course-explore">
          <h2>Explore Courses Under STEM</h2>
          <div className="course-grid">
            {fallbackCourses.map((course, idx) => (
              <div
                key={idx}
                className="course-card"
                onClick={() => setSelectedCourse(course)}
              >
                <div className="course-icon">{course.icon}</div>
                <div className="course-name">{course.name}</div>
              </div>
            ))}
          </div>
          <Link to="/more-courses" className="view-more">
            View more courses &raquo;
          </Link>
        </section>

        <section className="top-institutions">
          <h2>Discover Top Institutions Offering the Best STEM Education</h2>
          <div className="institutions-grid">
            {universities.map((university, idx) => (
              <a
                key={idx}
                href={university.url}
                className="institution-card"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={university.logo}
                  alt={university.name}
                  className="university-logo"
                />
                <p>{university.name}</p>
              </a>
            ))}
          </div>
          <Link to="/more-institutions" className="view-more-institutions">
            View more institutions &raquo;
          </Link>
        </section>

        {showQuiz && (
          <QuizModal
            onClose={() => setShowQuiz(false)}
            setRecommendedCourseList={setRecommendedCourses}
          />
        )}

        {selectedCourse && (
          <Stylepage
            course={selectedCourse}
            onClose={() => setSelectedCourse(null)}
          />
        )}
      </main>
    </div>
  );
};

export default Dashboard;
