import React from 'react';
import { useNavigate } from 'react-router-dom'; // ADD THIS
import con from "../assets/contactus.jpeg";
import './ContactUs.css'; // ADD CSS IMPORT

function ContactUs() {
  const navigate = useNavigate(); // ADD THIS HOOK

  const handleBackToHome = () => {
    navigate('/'); // NAVIGATE TO HOME
  };

  return (
    <div id='main'>
      <div className='img-con'>
        <img src={con} alt="Contact Us" />
      </div>
      <button className='btnx' onClick={handleBackToHome}>
        Back To Home Page
      </button>
    </div>
  );
}

export default ContactUs;