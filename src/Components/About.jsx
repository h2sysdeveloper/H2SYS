import React from 'react';
import './About.css';
function About() {
  return (
    <div className="about-page">

      <div className="top-about-section">
        <div className="about-box green-box">
          <p>
            H2SYS Technologies Pvt. Ltd. is dedicated to delivering innovative software, web,
            and cloud-based services to clients across industries. We help businesses grow
            digitally with reliable, scalable, and secure solutions.
          </p>
        </div>
        <div className="about-box blue-box">
          <p>
            Our experienced team ensures every project is delivered with quality and precision.
            We believe in building strong, long-term client relationships by offering the best
            technology solutions tailored to their unique needs.
          </p>
        </div>
      </div>

      <div className="about-intro-section">
        <div className="about-text">
          <h1><strong>About H2Sys Technologies</strong></h1>
          <p>
            Established on February 10, 2023, H2Sys Technologies Pvt Ltd is a dynamic software development company
            based in the heart of Hyderabad's IT hub, Madhapur. We specialize in delivering innovative software
            solutions that drive business growth and digital transformation.
          </p>
          <p>
            Our team of experienced developers and technology experts are passionate about creating robust, scalable,
            and user-friendly applications using the latest technologies and industry best practices.
          </p>
          <p>
            Located in the prestigious Kavuri Hills Phase 1, we serve clients across various industries, helping them
            achieve their digital goals through our comprehensive software development services.
          </p>
        </div>

        <div className="about-stats">
          <div className="stat-box">
            <h2>2023</h2>
            <p>Established</p>
          </div>
          <div className="stat-box">
            <h2>50+</h2>
            <p>Projects</p>
          </div>
          <div className="stat-box">
            <h2>100%</h2>
            <p>Client Satisfaction</p>
          </div>
          <div className="stat-box">
            <h2>24/7</h2>
            <p>Support</p>
          </div>
        </div>
      </div>

      <div className="about-choose">
        <h1> <strong>Why Choose Us?</strong></h1>
        <h4>We are right team for your business.We have the expertise and knowledge to provide unbiased advice and reliable IT solutions at a fair price.</h4>
        <p>With us,you'll feel understood.We carefully listen to your IT needs and then select the right technology solutions that fit.We treat your
          business like our own,taking a genuine interest in helping your company achieve its full potential.
        </p>
      </div>

      <div className="hire-us-section">
        <div className="hire-us-container">
          <h2>Hire Us For</h2>
          <div className="hire-us-items">
            <div className="hire-us-item">
              <h3>IT Services</h3>
              <p>
                Our IT Professionals team has ample years of experience in the core areas of diversified
                technologies to build an efficient product that you need.
              </p>
            </div>
            <div className="hire-us-item">
              <h3>IT Development</h3>
              <p>
                Looking out for customized solutions for your products? Our team will develop and deliver
                desired IT solutions that'll serve your purpose.
              </p>
            </div>
            <div className="hire-us-item">
              <h3>HR Management</h3>
              <p>
                With strategic talent acquisition and employer branding, we will ensure that top
                candidates are able to discover and connect with your organization.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
