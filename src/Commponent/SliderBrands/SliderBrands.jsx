import React, { Component } from "react";
import Slider from "react-slick";
import "./SliderBrands.css"
export const SliderBrands = () => {
 var settings = {
    dots: false,
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,
    pauseOnHover: true,
    arrows: false,
      responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 4
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 3
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 2
      }
    }
]
  };

  return (

<div className="slider">
  <h1>Brands</h1>
   <div className="slider-container">
      <Slider {...settings}>
        <div>
          <img src="https://cdn.iconscout.com/icon/free/png-256/free-apple-icon-download-in-svg-png-gif-file-formats--social-icons-color-pack-logos-432495.png?f=webp" alt="..." />
        </div>
        <div>
          <img src="https://pngfre.com/wp-content/uploads/nike-logo-18-1024x1024.png" alt="..." />
        </div>
        <div>
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg" alt="..." />
        </div>
        <div>
          <img src="https://traidcoupon.com/wp-content/uploads/2025/06/%D9%83%D9%88%D8%AF-%D8%AE%D8%B5%D9%85-%D8%AF%D9%8A%D9%81%D8%A7%D9%83%D8%AA%D9%88.png" alt="..." />
        </div>
        <div>
          <img src="https://images.samsung.com/is/image/samsung/assets/us/about-us/brand/logo/mo/360_197_1.png?$720_N_PNG$" alt="..." />
        </div>
        <div>
          <img src="https://upload.wikimedia.org/wikipedia/commons/3/37/Elaraby-group-logo.png" alt="..." />
        </div>
      </Slider>
    </div>
</div>

  
  )
}