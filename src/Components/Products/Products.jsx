import React from 'react'
import './Products.css'

const Products = () => {
  return (
    <div className='product-div'>
      <h1 className='product-h1' data-aos="fade-up">OUR PRODUCTS</h1>
      <div className='product-inner-div' data-aos="zoom-in">
        <div className='img-div1' data-aos="flip-left">
            <div className='img1-content' data-aos="zoom-in-up">
                <h2>Solar Water Heater</h2>
                <p>Powertroniks (India) Water Heaters harness the power ofthe sun to provide reliable, cost-effective hot water for residential and commercial use. Built with high-efficiency collectors and durable tanks, our systems help reduce electricity bills andenvironmental impact.</p>  
            </div>
        </div>
        <div className='img-div2' data-aos="flip-left">
            <div className='img1-content' data-aos="zoom-in-up">
              <h2>Solar Photovoltaic System</h2>
              <p>
                Our Solar Photovoltaic (PV) Systems convert sunlight
                into electricity, offering sustainable and efficient
                power solutions for homes, businesses, and industries.
                Powertroniks (India) provides custom grid-tied, off-grid, and
                hybrid systems designed for maximum performance and
                savings.
              </p>
            </div>
        </div>
        <div className='img-div3' data-aos="flip-left">
            <div  className='img1-content' data-aos="zoom-in-up">
            <h2>Heat Pump</h2>
              <p>
                Powertroniks (India) Heat Pumps are energy-efficient water
                heating solutions that extract heat from the
                surrounding air. Ideal for homes, hotels, and
                commercial spaces, our heat pumps offer up to 70%
                energy savings with reliable year-round performance.
              </p>
            </div>
        </div>
        <div className='img-div4' data-aos="flip-left">
            <div  className='img1-content' data-aos="zoom-in-up">
            <h2>Heat Exchangers</h2>
              <p>
                Powertroniks (India) Heat Exchangers are designed for
                efficient thermal transfer in HVAC,, and
                industrial systems. Engineered with high-quality
                materials, they ensure optimal heat recovery, energy
                savings, and long-lasting durability.
              </p>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Products
