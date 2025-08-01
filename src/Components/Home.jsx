import React from 'react';
import './Home.css';
import client1 from '../Assets/client1.jpeg';
import client2 from '../Assets/client2.jpeg';
import client3 from '../Assets/client3.jpeg';

function Home() {
  return (
    <>
      <div className="home">
        <h2>Innovative IT Solutions to Accelerate Your Business</h2>
        <p>
          Transform your ideas into powerful digital solutions with H2Sys Tech.
          We build reliable, future-ready technology that fuels business success.
        </p>
      </div>

      <div className="testimonial-section">
              <h2>What Our Clients Say</h2>
              <div className="testimonial-cards">
                <div className="testimonial-card">
                  <p className="stars">★★★★</p>
                  <p>H2SYS helped us build a custom solution that improved our workflow. Their team was responsive and delivered on time.</p>
                  <div className="client-info">
                    <img src={client1} alt="Ajay Kapoor" />
                    <strong>Ajay Kapoor</strong>
                  </div>
                </div>
                <div className="testimonial-card">
                  <p className="stars">★★★★★</p>
                  <p>The developers at H2SYS were professional and attentive to our needs. We’re very happy with the final product.</p>
                  <div className="client-info">
                    <img src={client2} alt="Arun Sinha" />
                    <strong>Arun Sinha</strong>
                  </div>
                </div>
                <div className="testimonial-card">
                  <p className="stars">★★★★★</p>
                  <p>Our website looks stunning and performs flawlessly thanks to the talented team at H2SYS. Highly recommend them!</p>
                  <div className="client-info">
                    <img src={client3} alt="Swetha Mishra" />
                    <strong>Swetha Mishra</strong>
                  </div>
                </div>
              </div>
            </div>
    </>
  );
}

export default Home;
