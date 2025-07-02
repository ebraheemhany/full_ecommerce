import React from "react";
import Slider from "react-slick";
import { CartProduct } from "../CartProduct/CartProduct";
export const SliderProducts = ({ header, category, products }) => {
  var settings = {
    dots: false,
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed:1500,
    pauseOnHover: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1175,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 985,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 750,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 540,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  // filter all products on category value
  const filterProducts = products.filter(
    (item) => item.category?.trim().toLowerCase() === category.toLowerCase()
  );

  return (
    
      <div className="slider" >
      <h1>{header}</h1>
     
        
        <Slider {...settings}>
   
       {filterProducts.map((product) => (
        
    <CartProduct
      element={product}
    />
    
  ))}

        </Slider>
        
      </div>
 
   
  );
};
