import React from "react";
import { FaBrain, FaChartBar, FaLock, FaRobot, FaCloud, FaMicrochip, FaEquals } from "react-icons/fa";
import { FaExternalLinkAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./MoreCourses.css";

const courses = [
  {
    name: "Neuroscience",
    icon: <FaBrain />,
    description: "Neuroscience explores the structure and function of the nervous system and brain.",
    links: [
      { name: "Coursera", url: "https://www.coursera.org/courses?query=neuroscience" },
      { name: "edX", url: "https://www.edx.org/learn/neu" },
    ],
  },
  {
    name: "Data Analytics",
    icon: <FaChartBar />,
    description: "Data Analytics involves examining data sets to draw conclusions about the information they contain.",
    links: [
      { name: "Coursera", url: "https://www.coursera.org/browse/data-science/data-analysis" },
      { name: "edX", url: "https://www.edx.org/learn/data-analytics" },
    ],
  },
  {
    name: "Cyber Security",
    icon: <FaLock />,
    description: "Cyber Security focuses on protecting systems, networks, and programs from digital attacks.",
    links: [
      { name: "Coursera", url: "https:www.coursera.org/courses?query=cybersecurity" },
      { name: "edX", url: "https://www.edx.org/learn/cybersecurity" },
    ],
  },
  {
    name: "Robotics",
    icon: <FaRobot />,
    description: "Robotics is the intersection of science, engineering and technology that produces machines, called robots.",
    links: [
      { name: "Coursera", url: "https://www.coursera.org/courses?query=robotics" },
      { name: "edX", url: "https://www.edx.org/learn/robotics" },
    ],
  },
  {
    name: "Cloud Computing",
    icon: <FaCloud />,
    description: "Cloud Computing is the delivery of different services through the Internet, including data storage, servers, databases, networking, and software.",
    links: [
      { name: "Coursera", url: "https://www.coursera.org/browse/information-technology/cloud-computing" },
      { name: "edX", url: "https://www.edx.org/learn/cloud-computing" },
    ],
  },
  {
    name: "Artificial Intelligence",
    icon: <FaMicrochip />,
    description: "Artificial Intelligence is the simulation of human intelligence processes by machines, especially computer systems.",
    links: [
      { name: "Coursera", url: "https://www.coursera.org/courses?query=artificial%20intelligence" },
      { name: "edX", url: "https://www.edx.org/learn/artificial-intelligence" },
    ],
  },
  {
    name: "Statistics",
    icon: <FaEquals />,
    description: "Statistics is the science concerned with developing and studying methods for collecting, analyzing, interpreting and presenting empirical data.",
    links: [
      { name: "Coursera", url: "https://www.coursera.org/courses?query=statistics" },
      { name: "edX", url: "https://www.edx.org/learn/statistics" },
    ],
  },
  {
    name: "Blockchain Technology",
    icon: <FaLock />, // Use a lock icon as a placeholder, could be updated later with a more appropriate icon
    description: "Blockchain Technology is a decentralized, distributed ledger that securely records transactions across a network.",
    links: [
      { name: "Coursera", url: "https://www.coursera.org/courses?query=blockchain" },
      { name: "edX", url: "https://www.edx.org/learn/blockchain" },
    ],
  },
  {
    name: "Machine Learning",
    icon: <FaBrain />,
    description: "Machine Learning is a branch of artificial intelligence that focuses on the development of algorithms that allow computers to learn from and make decisions based on data.",
    links: [
      { name: "Coursera", url: "https://www.coursera.org/browse/data-science/machine-learning" },
      { name: "edX", url: "https://www.edx.org/learn/machine-learning" },
    ],
  },
  {
    name: "Internet of Things (IoT)",
    icon: <FaMicrochip />,
    description: "The Internet of Things (IoT) is a network of physical devices that are connected and can exchange data, enhancing the interaction between the physical world and digital systems.",
    links: [
      { name: "Coursera", url: "https://www.coursera.org/courses?query=iot" },
      { name: "edX", url: "https://www.edx.org/masters/micromasters/curtinx-internet-of-things-iot" },
    ],
  },
  {
    name: "Augmented Reality (AR) & Virtual Reality (VR)",
    icon: <FaRobot />,
    description: "AR and VR technologies provide immersive experiences that blend the digital and physical worlds, creating unique ways of interacting with technology.",
    links: [
      { name: "Coursera", url: "https://www.coursera.org/courses?query=augmented%20reality" },
      { name: "edX", url: "https://www.edx.org/learn/virtual-reality" },
    ],
  },
  {
    name: "Quantum Computing",
    icon: <FaEquals />,
    description: "Quantum Computing leverages the principles of quantum mechanics to perform computations that are infeasible for classical computers.",
    links: [
      { name: "Coursera", url: "https://www.coursera.org/courses?query=quantum%20computing" },
      { name: "edX", url: "https://www.edx.org/learn/quantum-computing" },
    ],
  },
  {
    name: "Game Development",
    icon: <FaRobot />,
    description: "Game Development involves the process of creating and designing interactive video games, including coding, graphics, and user experience.",
    links: [
      { name: "Coursera", url: "https://    www.coursera.org/courses?query=game%20development" },
      { name: "edX", url: "https://www.edx.org/learn/game-development" },
    ],
  },
];


const MoreCourses = () => {
  return (
    <div className="more-courses-wrapper">
    <header class="courses-header">
    <h1>Explore More STEM Courses</h1>
    <a href="/dashboard" class="back-link">Back to Dashboard</a>
  </header>
      <div className="more-courses-grid">
        {courses.map((course, idx) => (
          <div className="course-card-modern" key={idx}>
            <div className="course-icon-modern">{course.icon}</div>
            <h3 className="course-name-modern">{course.name}</h3>
            <p className="course-description-modern">{course.description}</p>
            <div className="course-links-modern">
              {course.links.map((link, i) => (
                <a
                  href={link.url}
                  key={i}
                  className="course-link-button"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.name} <FaExternalLinkAlt />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoreCourses;
