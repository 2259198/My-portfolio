import React from "react";
import "./ProjectCard.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

export default function ProjectCard({
  title,
  description,
  image,
  link
}) {

  return (
    <article className="project-card">

      <div className="project-image">

        <img src={image} alt={title} />

        <div className="image-overlay">
          <span>PROJECT</span>
        </div>

      </div>

      <div className="project-content">

        <h3>{title}</h3>

        <p>{description}</p>

        <a href={link} target="_blank" rel="noopener noreferrer" className="project-link" >
          View Project

          <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
        </a>

      </div>

    </article>
  );
}
