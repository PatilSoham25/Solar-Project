import React from 'react'
import './Footer.css'
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">

        {/* Left Section */}
        <div className="footer-col logo-col" data-aos="fade-right">
          <img
            src="https://powertroniksolar.com/images/Powertroniks-Solar-img/Powertroniks-solar-logo.jpg"
            alt="Powertroniks Solar"
            className="footer-logo"
          />
          <p>
            Powertroniks (India), an initiative of industry professionals with a
            goal of bringing technology and innovation into renewable energy.
          </p>

          <div className="social-icons">
            <span><Facebook /></span>
            <span><Twitter /></span>
            <span><Linkedin /></span>
            <span><Instagram /></span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col" data-aos="fade-down">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Case Study</li>
            <li>Clients</li>
            <li>Blogs</li>
            <li>Career</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* About */}
        <div className="footer-col" data-aos="fade-down">
          <h3>About Powertroniks (India) Solar</h3>
          <ul>
            <li>About Us</li>
            <li>Our Infrastructure</li>
            <li>Vision & Mission</li>
            <li>Privacy and Policy</li>
          </ul>
        </div>

        {/* Products */}
        <div className="footer-col" data-aos="fade-down">
          <h3>Our Products</h3>
          <ul>
            <li>Solar Water Heater</li>
            <li>Solar Photovoltaic System</li>
            <li>Heat Pump</li>
            <li>Heat Exchangers</li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>
          Copyright © 2025 Powertroniks (India) Pvt. Ltd. All rights reserved. |
          Powered by <span>Creative Globe</span>
        </p>
      </div>
    </footer>
  )
}

export default Footer
