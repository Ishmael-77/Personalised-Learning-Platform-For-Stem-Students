import React from "react";
import { Link } from "react-router-dom";
import "./MoreInstitutionsPage.css";

const moreUniversities = [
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
  {
    name: "Ashesi University",
    logo: "/ashesi-logo.png",
    url: "https://www.ashesi.edu.gh/",
  },
  {
    name: "Academic City University College",
    logo: "/academic-city-logo.png",
    url: "https://acity.edu.gh/",
  },
  {
    name: "Lancaster University Ghana",
    logo: "/lancaster-ghana-logo.png",
    url: "https://lancaster.edu.gh/",
  },
  {
    name: "Regent University College of Science and Technology",
    logo: "/regent-logo.png",
    url: "https://regent.edu.gh/",
  },
  {
    name: "Pentecost University",
    logo: "/pentecost-logo.png",
    url: "https://www.pentvars.edu.gh/",
  },
  {
    name: "Ghana Communication Technology University",
    logo: "/gctu-logo.png",
    url: "https://site.gctu.edu.gh/",
  },
  {
    name: "University of Energy and Natural Resources",
    logo: "/uenr-logo.png",
    url: "https://uenr.edu.gh/",
  },
  {
    name: "Cape Coast Technical University",
    logo: "/cctu-logo.png",
    url: "https://www.cctu.edu.gh/",
  },
];

const MoreInstitutionsPage = () => {
  return (
    <div className="more-institutions-page">
      <header>
        <h1>More STEM Institutions</h1>
        <Link to="/dashboard" className="back-link">← Back to Dashboard</Link>
      </header>
      <div className="institutions-grid">
        {moreUniversities.map((university, idx) => (
          <a
            key={idx}
            href={university.url}
            target="_blank"
            rel="noopener noreferrer"
            className="institution-card"
          >
            <img src={university.logo} alt={university.name} className="university-logo" />
            <p>{university.name}</p>
          </a>
        ))}
      </div>
    </div>
  );
};

export default MoreInstitutionsPage;
