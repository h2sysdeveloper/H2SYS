import React from 'react';
import './Services.css';
import logo1 from '../Assets/logo1.png';
import logo2 from '../Assets/logo2.png';
import logo3 from '../Assets/logo3.png';
import logo4 from '../Assets/logo4.png';
import logo5 from '../Assets/logo5.png';
import logo6 from '../Assets/logo6.png';
import logo7 from '../Assets/logo7.png';
import logo8 from '../Assets/logo8.png';
import services from '../Assets/services.jpg'; 

function Services() {
  return (
    <>
      <div className="services">
        <h2>Our Services</h2>
        <div className="service-list">
          <div className="service-page">
            <h3>Custom Software Development</h3>
            <p>Tailor made software solutions for business needs</p>
          </div>
          <div className="service-page">
            <h3>Web Application Development</h3>
            <p>Responsive and Dynamic websites using modern frameworks</p>
          </div>
          <div className="service-page">
            <h3>Mobile App Development</h3>
            <p>Android and iOS application development for all industries</p>
          </div>
        </div>

        <div className="services-image-wrapper">
          <img src={services} alt="Services Banner" className="services-image" />
        </div>
      </div>
      
      <div className="clients-section">
  <h2>Clients We Worked With</h2>
  <div className="logo-marquee">
    <div className="logo-track">
      <img src={logo1} alt="Client Logo 1" />
      <img src={logo2} alt="Client Logo 2" />
      <img src={logo3} alt="Client Logo 3" />
      <img src={logo4} alt="Client Logo 4" />
      <img src={logo5} alt="Client Logo 5" />
      <img src={logo6} alt="Client Logo 6" />
      <img src={logo7} alt="Client Logo 7" />
      <img src={logo8} alt="Client Logo 8" />

    
      <img src={logo1} alt="Client Logo 1" />
      <img src={logo2} alt="Client Logo 2" />
      <img src={logo3} alt="Client Logo 3" />
      <img src={logo4} alt="Client Logo 4" />
      <img src={logo5} alt="Client Logo 5" />
      <img src={logo6} alt="Client Logo 6" />
      <img src={logo7} alt="Client Logo 7" />
      <img src={logo8} alt="Client Logo 8" />
    </div>
  </div>
</div>

      
    </>
  );
}

export default Services;
