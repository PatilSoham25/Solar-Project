import React from 'react'
import './About.css'

const About = () => {
  return (
    <div className='about-section'>
    <h1 data-aos="fade-down">ABOUT US</h1>
        <div className='image-outer-container'>
            <div className='image-div'>
                <img src="https://thumbs.dreamstime.com/b/solar-panels-wind-turbines-green-field-under-bright-sunshine-blue-sky-generate-renewable-energy-vibrant-illuminated-363475483.jpg" alt="" data-aos="fade-down-right"/>
                <img src="https://thumbs.dreamstime.com/z/solar-panel-wind-turbine-farm-grassland-clear-sky-solar-panel-wind-turbine-farm-grassland-clear-sky-345820271.jpg" alt="" data-aos="fade-down-left" />
                <img src="https://cbx-prod.b-cdn.net/COLOURBOX34684085.jpg?width=800&height=800&quality=70" alt="" data-aos="fade-up-right" />
                <img src="https://static.vecteezy.com/system/resources/thumbnails/001/235/999/small/solar-panel-on-blue-sky-background.jpg" alt="" data-aos="fade-up-left" />
            </div>
            <div className='information'>
                <h1 data-aos="fade-down">Powertroniks (India) Pvt. Ltd.</h1>
                <p data-aos="fade-down">Powertroniks (India), an initiative of industry professionals with a goal of bringing technology and innovation into renewable energy and non polluting power to homes and business in India and across the world. Over the years our vision and scope has steadily expanded together with the technological advances and rapid growth of the renewable energy industry. Beginning from a small trading company to a fully integrated manufacturer in just four years. Our products have gained acceptance in domestic and international markets, Owing to their superior quality, durability, reliability and technology, we manufacture a complete range of solar Thermal, Solar Power Systems, Heat Exchanger and Stainless Steel Tanks. With a penchant for Perfection, commitment to excellence and meeting world class standards, we strive to satisfy the customer in terms of quality at an affordable Price.</p>
                <br />
                <button data-aos="fade-left">More About</button>
            </div>
        </div>

    </div>
  )
}

export default About
