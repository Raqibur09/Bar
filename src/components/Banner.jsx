import React from 'react'
import Ban from "../assets/Group 10.png"
import Slider from 'react-slick';

const Banner = () => {
     var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows:false,
    appendDots: dots => (
      <div
        style={{
          borderRadius: "10px",
          padding: "10px",
          position:'absolute',
          top:"50%",
          transform:"translateY(-50%)",
          left:"10%",

        }}
      >
        <ul style={{ margin: "0px" }}> {dots} </ul>
      </div>
    ),
    customPaging: i => (
      <div
        style={{
          width: "30px",
          color: "blue",
          padding:"10px 0",
          color:"transparent",
          borderRight: "2px #fff solid"
        }}
      >
        0{i + 1}
      </div>
    )
  };

  return (
    <section>
        <Slider {...settings}>
            <div className="">
                <img src={Ban} alt="" />
            </div>
            <div className="">
                <img src={Ban} alt="" />
            </div>
            <div className="">
                <img src={Ban} alt="" />
            </div>
            <div className="">
                <img src={Ban} alt="" />
            </div>
        </Slider>
    </section>
  )
}

export default Banner
