import React, { useEffect, useState } from 'react';
import './Contact.css';
import axios from "axios";

function Contact() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phno: '',
    message: ''
  });

  useEffect(() => {
    axios.get('http://localhost:8081/get-Contact')
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.error('Error fetching users:', error);
      });
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8081/add-user", formData);
      alert("Message sent successfully!");
      setFormData({ name: '', email: '', phno: '', message: '' });

    
      const res = await axios.get("http://localhost:8081/get-Contact");
      setUsers(res.data);

    } catch (error) {
      console.error("Error sending message:", error);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="contact">

      <p>
        📍 Address: 2nd floor, Plot No 63, Kavuri Hills, Phase 1, Madhapur, Hyderabad, India - 500033<br />
        📞 Phone: +91-7893439584<br />
        📧 Email: h2sys.tech@gmail.com<br />
      </p>

      <div className="map-container">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3806.3857647738714!2d78.39545897516618!3d17.44124088345515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTfCsDI2JzI4LjUiTiA3OMKwMjMnNTIuOSJF!5e0!3m2!1sen!2sin!4v1751281287864!5m2!1sen!2sin"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Map Location"
        ></iframe>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <h2>Contact Us</h2>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="tel"
          name="phno"
          placeholder="Enter Ph No"
          pattern="[0-9]{10}"
          value={formData.phno}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>
        <button type="submit">Send Message</button>
      </form>

    </div>
  );
}

export default Contact; 