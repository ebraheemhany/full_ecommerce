import "./Hero.css";
import Slider from "react-slick";
import banner_men from "../../img/banner_mens.png";
import banner_women from "../../img/banner_women.png";
import banner_kids from "../../img/banner_kids.png";

export const Hero = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true,
  };

  return (
    <div className="hero">
      <Slider {...settings}>
        <div className="banner-img">
          <img src={banner_men} alt="banner men" />
        </div>
        <div className="banner-img">
          <img src={banner_women} alt="banner women" />
        </div>
        <div className="banner-img">
          <img src={banner_kids} alt="banner kids" />
        </div>
      </Slider>
    </div>
  );
};
