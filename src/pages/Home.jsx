import React, { useState } from "react";
import { Link } from "react-router-dom";
import meImage from "../assets/me.webp";
import "./Home.scss";

import projects from "../data/projects";
import CV_English from "../assets/CV/Alexander_Rankov_CV_EN.pdf";
import gmailLogo from "../assets/Icons/gmail.svg";
import linkedInLogo from "../assets/Icons/linkedin_blue.svg";
import githubLogo from "../assets/Icons/github_blue.svg";

import { motion, AnimatePresence } from "framer-motion";

export default function Home() {

  const calculateAge = (birthdate) => {
    const today = new Date();
    const birth = new Date(birthdate);

    let age = today.getFullYear() - birth.getFullYear();

    const monthDiff = today.getMonth() - birth.getMonth();
    const dayDiff = today.getDate() - birth.getDate();

    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
      age--;
    }

    return age;
  };

  const age = calculateAge("2005-04-22");
  const [showIntro, setShowIntro] = useState(true);

  const featuredProjects = projects.slice(0, 2);

  return (
    <motion.section className="home" id="home"
      initial={{
        clipPath: "inset(0 0 100% 0)",
        opacity: 0,
        boxShadow: "0 0 0 rgba(0,0,0,0)"
      }}
      animate={{
        clipPath: "inset(0 0 0% 0)",
        opacity: 1,
        boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
      }}
      transition={{
        duration: 1,
        ease: [0.22, 1, 0.36, 1]
      }}
    >

      <AnimatePresence>
        {showIntro && (
          <motion.div className="welcome-overlay" initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: {
              duration: 1.5,
              ease: "easeInOut"
            }
          }}
          >
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{
              duration: 1,
              ease: "easeOut"
            }}
            >
              Welcome
            </motion.h1>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} onAnimationComplete={() => setShowIntro(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container">

        <div className="hero-rectangle">
          <div className="hero-content">

            <div className="text">

              <h1>Hello, I'm Alexander Rankov.</h1>

              <h3>SOFTWARE ENGINEERING STUDENT</h3>

              <p> I'm a {age} year-old based in Vaudreuil-Dorion, Canada. I'm a software engineering student at École de technologie supérieure (ÉTS), focusing on game development and AI. I would love to work in a game studio or in artificial intelligence.
              </p>

              <div className="CV_download">
                <div className="links-align">

                  <a className="btn_download" href={CV_English} download="Rankov_Alexander_CV_EN.pdf" >
                    Download CV
                  </a>

                  <div className="social-links">

                    <a href="https://www.linkedin.com/in/alexander-rankov-19aa77309/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" >
                      <img src={linkedInLogo} alt="LinkedIn" />
                    </a>

                    <a href="mailto:alexanderrankov@gmail.com" aria-label="Email" >
                      <img src={gmailLogo} alt="Email" />
                    </a>

                    <a href="https://github.com/2259198" target="_blank" rel="noopener noreferrer" aria-label="GitHub" >
                      <img src={githubLogo} alt="GitHub" />
                    </a>

                  </div>
                </div>
              </div>
            </div>

            <div className="image">
              <img src={meImage} alt="Alexander Rankov" />
            </div>

          </div>
        </div>

        <section className="showcase" id="projects">

          <div className="showcase-heading">

            <div>
              <span className="section-label"> WHAT I'VE BEEN WORKING ON </span>

              <h2>Selected Projects<span>.</span></h2>

              <p> A collection of projects I've designed, developed and brought to life.
              </p>
            </div>

            <Link to="/projects" className="all-projects-link">
              View all projects <span>↗</span>
            </Link>

          </div>


          <div className="featured-grid">

            {featuredProjects.map((project, index) => (

              <Link to={`/projects/${index}`} className="featured-card" key={project.title}>

                <div className="featured-image">

                  <img
                    src={project.image}
                    alt={`${project.title} project`}
                  />

                  <span className="featured-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>

                <div className="featured-content">

                  <div className="featured-title">
                    <h3>{project.title}</h3>
                    <span>Explore project ↗</span>
                  </div>

                  <p>{project.description}</p>

                  <span className="featured-date">
                    {project.finishedDate.toLocaleDateString("en-GB")}
                  </span>

                </div>

              </Link>

            ))}

          </div>
        </section>

      </div>

    </motion.section>
  );
}
