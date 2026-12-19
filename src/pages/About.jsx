import React from 'react';
import './About.scss';

import meImage from '../assets/me.webp';
import skills from "../data/skills";
import programming from '../data/programming';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCode, faLocationDot, faGraduationCap, faBriefcase, faGamepad, faArrowUpRightFromSquare} from "@fortawesome/free-solid-svg-icons";


export default function About() {

  const education = [
    {
      date: "2025 - Present",
      title: "Bachelor's Degree in Software Engineering",
      institution: "École de technologie supérieure (ÉTS)"
    },
    {
      date: "2022 - 2025",
      title: "College Diploma in Multimedia Integration",
      institution: "Collège de Maisonneuve"
    }
  ];

  const experience = [
    {
      date: "May 2026 - August 2026",
      title: "Research Intern",
      institution: "3D Cadastral Systems, UX Design and 3D Geovisualization"
    },
    {
      date: "March 2025 - May 2025",
      title: "Video Editor Intern",
      institution: "Hockey Québec"
    },
    {
      date: "July 2024 - June 2026",
      title: "Bagger",
      institution: "Metro"
    }
  ];

  const interests = [
    "Game Development",
    "Artificial Intelligence",
    "Programming",
    "Travel",
    "Sports",
    "Music",
    "Learning"
  ];

  return (
    <section className="about" id="about">

      <div className="about-container">

        <div className="about-heading">
          <span className="section-label">GET TO KNOW ME</span>
          <h1>About <span>Me.</span></h1>
          <p>
            A little more about my background, technical skills
            and the experiences that shaped my journey.
          </p>
        </div>

        <div className="profile-card">

          <div className="profile-image">
            <img src={meImage} alt="Alexander Rankov" />
          </div>

          <div className="profile-info">

            <span className="profile-label">
              SOFTWARE ENGINEERING STUDENT
            </span>

            <h2>Alexander Rankov</h2>

            <div className="profile-location">
              <FontAwesomeIcon icon={faLocationDot} />
              <span>Vaudreuil-Dorion, Québec, Canada</span>
            </div>

            <p> I'm a software engineering student at École de technologie supérieure (ÉTS). I'm interested in game development, artificial intelligence and software development. <br /><br /> I enjoy building interactive experiences, exploring new technologies and continuously improving my programming skills through personal and collaborative projects.
            </p>

          </div>

        </div>

        <div className="about-section">

          <div className="section-heading">
            <span className="section-label">WHAT I WORK WITH</span>
            <h2>Technical Skills.</h2>
          </div>

          <div className="skills-grid">

            <div className="skill-card">

              <div className="skill-icon">
                <FontAwesomeIcon icon={faCode} />
              </div>

              <h3>Programming</h3>

              <p> Programming languages and technologies I use to develop applications and projects. </p>

              <div className="skill-tags">
                {programming.map((item, index) => (
                  <span key={index}>
                    {item.programming}
                  </span>
                ))}
              </div>

            </div>


            <div className="skill-card">

              <div className="skill-icon">
                <FontAwesomeIcon icon={faBriefcase} />
              </div>

              <h3>Software & Tools</h3>

              <p> Software and development tools I use throughout my projects. </p>

              <div className="skill-tags">
                {skills.map((item, index) => (
                  <span key={index}>
                    {item.skills}
                  </span>
                ))}
              </div>

            </div>

          </div>

        </div>

        <div className="about-section">

          <div className="section-heading">
            <span className="section-label">MY BACKGROUND</span>
            <h2>Education & Experience.</h2>
          </div>

          <div className="background-grid">

            <div className="background-card">

              <div className="background-title">

                <div className="background-icon">
                  <FontAwesomeIcon icon={faGraduationCap} />
                </div>

                <div>
                  <h3>Education</h3>
                  <p>My academic journey</p>
                </div>

              </div>

              <div className="timeline">

                {education.map((item, index) => (

                  <div className="timeline-item" key={index}>

                    <span className="timeline-date">
                      {item.date}
                    </span>

                    <h4>{item.title}</h4>

                    <p>{item.institution}</p>

                  </div>

                ))}

              </div>

            </div>

            <div className="background-card">

              <div className="background-title">

                <div className="background-icon">
                  <FontAwesomeIcon icon={faBriefcase} />
                </div>

                <div>
                  <h3>Experience</h3>
                  <p>My professional journey</p>
                </div>

              </div>

              <div className="timeline">

                {experience.map((item, index) => (

                  <div className="timeline-item" key={index}>

                    <span className="timeline-date">
                      {item.date}
                    </span>

                    <h4>{item.title}</h4>

                    <p>{item.institution}</p>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

        <div className="interests-card">

          <div className="interests-heading">

            <div className="background-icon">
              <FontAwesomeIcon icon={faGamepad} />
            </div>

            <div>
              <span className="section-label">BEYOND THE CODE</span>
              <h2>Interests & Hobbies.</h2>
            </div>

          </div>

          <p> Outside of software development, I enjoy exploring different interests, discovering new places and learning new things. </p>

          <div className="interest-tags">

            {interests.map((interest, index) => (
              <span key={index}>
                {interest}
              </span>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}
