import React, { useState } from 'react';
import './Contact.scss';
import gmailLogo from "../assets/Icons/gmail.svg";
import linkedInLogo from "../assets/Icons/linkedin_blue.svg";
import githubLogo from "../assets/Icons/github_blue.svg";
import emailjs from 'emailjs-com';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faEnvelope, faArrowUpRightFromSquare, faPaperPlane} from '@fortawesome/free-solid-svg-icons';


export default function Contact() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [status, setStatus] = useState('');
  const [isSending, setIsSending] = useState(false);


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    setIsSending(true);
    setStatus('');

    emailjs.send(  "service_a2qqhdq", "template_kj4nmlm",
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      },
      "_KZ0EmzUO11dMr56o"
    ).then(() => {
        setStatus('success');

        setFormData({
          name: '',
          email: '',
          message: ''
        });
      }).catch((error) => {
        console.error(error);
        setStatus('error');
      }).finally(() => {
        setIsSending(false);
      });
  };


  return (

    <section className="contact" id="contact">

      <div className="contact-container">

        <div className="contact-heading">

          <span className="section-label"> GET IN TOUCH </span>

          <h1> Let's Connect.
          </h1>

          <p> Have a question, an interesting opportunity or a project in mind? Feel free to reach out. I'd be happy to hear from you!</p>

        </div>

        <div className="contact-grid">

          <div className="contact-information">

            <div className="contact-intro">

              <h2>Let's talk.</h2>

              <p> I'm always interested in connecting with other developers, discussing new ideas and exploring opportunities in software and game development.</p>

            </div>

            <a href="mailto:alexanderrankov@gmail.com" className="contact-method" >

              <div className="method-icon">
                <FontAwesomeIcon icon={faEnvelope} />
              </div>

              <div className="method-text">
                <span>Email</span>
                <h3>Get in touch</h3>
              </div>

              <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="external-icon" />

            </a>

            <div className="contact-method location-card">

              <div className="method-icon">
                <FontAwesomeIcon icon={faLocationDot} />
              </div>

              <div className="method-text">
                <span>Location</span>
                <h3>Vaudreuil-Dorion, Québec, Canada</h3>
              </div>

            </div>

            <div className="social-section">

              <h3>Find me online</h3>

              <div className="social-links">

                <a href="https://www.linkedin.com/in/alexander-rankov-19aa77309/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" >
                  <img src={linkedInLogo} alt="LinkedIn" />
                </a>

                <a href="https://github.com/2259198" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <img src={githubLogo} alt="GitHub" />
                </a>

                <a href="mailto:alexanderrankov@gmail.com" aria-label="Email">
                  <img src={gmailLogo} alt="Email" />
                </a>

              </div>

            </div>

          </div>

          <div className="contact-form-card">

            <div className="form-heading">

              <div className="form-icon">
                <FontAwesomeIcon icon={faPaperPlane} />
              </div>

              <div>
                <h2>Send a Message</h2>
                <p>I'll get back to you as soon as possible.</p>
              </div>

            </div>


            <form onSubmit={handleSubmit}>

              <div className="form-group">

                <label htmlFor="contact-name">
                  Your Name
                </label>

                <input id="contact-name" type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange} required />

              </div>


              <div className="form-group">

                <label htmlFor="contact-email">
                  Your Email
                </label>

                <input id="contact-email" type="email" name="email" placeholder="Enter your email address" value={formData.email} onChange={handleChange} required/>

              </div>


              <div className="form-group">

                <label htmlFor="contact-message">
                  Your Message
                </label>

                <textarea id="contact-message" name="message" placeholder="Write your message here..." value={formData.message} onChange={handleChange} required rows="6"/>

              </div>


              <button type="submit" disabled={isSending} >

                {isSending ? "Sending..." : "Send Message"}

                {!isSending && (
                  <FontAwesomeIcon icon={faPaperPlane} />
                )}

              </button>


              {status === 'success' && (
                <p className="form-status success">
                  Your message was sent successfully!
                </p>
              )}

              {status === 'error' && (
                <p className="form-status error">
                  Something went wrong. Please try again.
                </p>
              )}

            </form>

          </div>

        </div>

      </div>

    </section>

  );
}
