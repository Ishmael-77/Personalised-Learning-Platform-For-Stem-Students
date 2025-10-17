import {
  FaBrain,
  FaChartBar,
  FaLock,
  FaRobot,
  FaCloud,
  FaMicrochip,
  FaEquals,
} from "react-icons/fa";

const iconMap = {
  "Neuroscience": {
    name: "Neuroscience",
    icon: <FaBrain />,
    description:
      "Neuroscience explores the structure and function of the nervous system and brain.",
    links: [
      {
        name: "Coursera",
        url: "https://www.coursera.org/courses?query=neuroscience",
      },
      { name: "edX", url: "https://www.edx.org/learn/neuroscience" },
    ],
  },
  "Data Analytics": {
    name: "Data Analytics",
    icon: <FaChartBar />,
    description:
      "Data Analytics involves examining data sets to draw conclusions about the information they contain.",
    links: [
      {
        name: "Coursera",
        url: "https://www.coursera.org/browse/data-science/data-analysis",
      },
      { name: "edX", url: "https://www.edx.org/learn/data-analytics" },
    ],
  },
  "Cyber Security": {
    name: "Cyber Security",
    icon: <FaLock />,
    description:
      "Cyber Security focuses on protecting systems, networks, and programs from digital attacks.",
    links: [
      {
        name: "Coursera",
        url: "https://www.coursera.org/courses?query=cybersecurity",
      },
      { name: "edX", url: "https://www.edx.org/learn/cybersecurity" },
    ],
  },
  "Robotics": {
    name: "Robotics",
    icon: <FaRobot />,
    description:
      "Robotics is the intersection of science, engineering and technology that produces machines, called robots.",
    links: [
      {
        name: "Coursera",
        url: "https://www.coursera.org/courses?query=robotics",
      },
      { name: "edX", url: "https://www.edx.org/learn/robotics" },
    ],
  },
  "Cloud Computing": {
    name: "Cloud Computing",
    icon: <FaCloud />,
    description:
      "Cloud Computing is the delivery of services over the Internet like storage, servers, databases, and software.",
    links: [
      {
        name: "Coursera",
        url:
          "https://www.coursera.org/browse/information-technology/cloud-computing",
      },
      { name: "edX", url: "https://www.edx.org/learn/cloud-computing" },
    ],
  },
  "Artificial Intelligence": {
    name: "Artificial Intelligence",
    icon: <FaMicrochip />,
    description:
      "Artificial Intelligence is the simulation of human intelligence processes by machines, especially computer systems.",
    links: [
      {
        name: "Coursera",
        url:
          "https://www.coursera.org/courses?query=artificial%20intelligence",
      },
      { name: "edX", url: "https://www.edx.org/learn/artificial-intelligence" },
    ],
  },
  "Statistics": {
    name: "Statistics",
    icon: <FaEquals />,
    description:
      "Statistics is the science of collecting, analyzing, and interpreting data.",
    links: [
      {
        name: "Coursera",
        url: "https://www.coursera.org/courses?query=statistics",
      },
      { name: "edX", url: "https://www.edx.org/learn/statistics" },
    ],
  },
};

export default iconMap;
