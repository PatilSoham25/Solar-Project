import React from 'react'
import './Contact.css'

const Contact = () => {
  return (
    <div className='contact-section'>
      <div className='contact-img' data-aos="fade-right">
        <img src="	https://www.powertroniksolar.com/images/cta-image.jpg" alt="" />
      </div>
      <div className='contact-info' data-aos="fade-left">
        <h1 data-aos="fade-down">Have Questions? <span>Call Us</span> +91 9090909090</h1>
        <p data-aos="fade-up">It is a long established fact that a reader will be distracted by the readable content of a page <br />when looking at its layout.</p>
      </div>
    </div>
  )
}

export default Contact
