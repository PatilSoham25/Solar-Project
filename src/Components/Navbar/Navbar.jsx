import React from 'react'
import './Navbar.css'
import { Mail, Phone, Facebook, Twitter, Linkedin, Instagram, ChevronDown } from 'lucide-react';

const Navbar = () => {
  return (
    <div className='navbar-section'>
      <div className='info-div' data-aos="fade-down">
        <div className='div-1'>
          <p><Mail />info@powersolar.com</p>
          <p><Phone />+91 9898989898</p>
        </div>
        <div className='div-2'>
          <Facebook />
          <Twitter />
          <Linkedin />
          <Instagram />
        </div>
      </div>
      <div className='nav-main'>
        <div className='logo' data-aos="zoom-in" data-aos-duration="3000">
          <img src="https://powertroniksolar.com/images/Powertroniks-Solar-img/Powertroniks-solar-logo.jpg" alt="" />
        </div>
        <div className='nav-li' data-aos="fade-up"
     data-aos-duration="3000">
          <li>Home</li>
          <li className='dropdown'>
          <span>About <ChevronDown /></span>
            <ul className='dropdown-menu'>
              <li>About Us</li>
              <li>Our Infrastructure</li>
              <li>Vission & Mission</li>
            </ul>
          </li>
          <li className='dropdown'>
            <span>Products <ChevronDown /> </span>
            <ul className='dropdown-menu'>
              <li>Solar Panels</li>
              <li>Inverters</li>
              <li>Batteries</li>
              <li>Solar Pumps</li>
            </ul>
          </li>

          <li>Case Study</li>
          <li>Clients</li>
          <li>Blogs</li>
          <li>Career</li>
          <li>Contact Us</li>
        </div>
      </div>
      <div className='content'data-aos="fade-right">
        <p className='company-name' data-aos="fade-right">WELCOME TO POWERTRONIKS (INDIA) PVT. LTD</p>
        <h1 className='heading' data-aos="fade-right" data-aos-duration="2000">Powering a Greener <br />Tomorrow Description</h1>
        <p className='desc' data-aos="fade-right" data-aos-duration="3000">Harness the sun's energy with our advanced solar solutions—designed to save money, <br />reduce emissions, and promote sustainability.</p>
      </div>
    </div>
  )
}

export default Navbar
