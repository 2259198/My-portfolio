import React, { useState } from "react";
import { Link } from "react-router-dom";
import projects from "../data/projects";
import "./Projects.scss";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { iconMap } from "../data/iconMap";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = [
    "All",
    "Game Development",
    "Web Development",
    "Software Development",
    "Video & Editing",
    "Research"
  ];

  const filteredProjects = activeFilter === "All" ? projects : projects.filter( (project) => project.category === activeFilter );

  return (
    <div className="projects-page">
      <div className="container">
        <div className="projects-heading">

          <span className="section-label"> MY WORK </span>

          <h1>My Projects</h1>

          <p> A collection of my software development, game development and creative projects. </p>

          <span className="project-count">
            {String(filteredProjects.length).padStart(2, "0")}
            {" / "}
            {String(projects.length).padStart(2, "0")}
            {" PROJECTS"}
          </span>

        </div>

        <div className="project-filters">

          {categories.map((category) => (

            <button key={category} type="button" className={`filter-button ${
                activeFilter === category ? "active" : ""
              }`} onClick={() => setActiveFilter(category)} aria-pressed={activeFilter === category} >
              {category}
            </button>

          ))}

        </div>

        <div className="grid">

          {filteredProjects.length > 0 ? (  filteredProjects.map((project) => {

              const originalIndex = projects.indexOf(project);

              return (

                <article className="project-card" key={project.title}>

                  <div className="project-image">

                    <img src={project.image} alt={`${project.title} project`} />

                    <span className="project-number"> {String(originalIndex + 1).padStart(2, "0")} </span>

                  </div>

                  <div className="project-content">

                    <h2>{project.title}</h2>

                    <p className="project-description">
                      {project.description}
                    </p>

                    <ul className="tech-list">

                      {project.icon.map((iconKey, i) => {

                        const icon = iconMap[iconKey];

                        if (!icon) return null;

                        return (
                          <li key={i}>

                            {typeof icon === "string" ? (

                              <img src={icon} alt={iconKey} className="tech-icon" />

                            ) : (

                              <FontAwesomeIcon icon={icon} className="tech-icon" />

                            )}

                          </li>
                        );

                      })}

                    </ul>

                    <div className="project-footer">

                      <span className="date">  {project.finishedDate.toLocaleDateString("en-GB")} </span>

                      <Link to={`/projects/${originalIndex}`} className="learn-more" >
                        Learn More <span>↗</span>
                      </Link>

                    </div>

                  </div>

                </article>

              );

            })

          ) : (

            <div className="no-projects">
              <h2>No projects found</h2>
              <p> There are currently no projects in this category. </p>

              <button type="button" className="filter-button" onClick={() => setActiveFilter("All")} >
                View all projects
              </button>
            </div>

          )}

        </div>

      </div>
    </div>
  );
};

export default Projects;
