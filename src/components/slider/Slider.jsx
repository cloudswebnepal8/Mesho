// components/Slider.jsx
import React, { useState } from 'react';
import { sliderItems } from "../../../data"
import './Slider.scss';

const Slider = () => {
const [slideIndex, setSlideIndex] = useState(0);

const handleClick = (direction) =>{
  if(direction === "left"){
    setSlideIndex(slide>0 ? slideIndex -1: sliderItems.length -1);
  }
  else{
    setSlideIndex(slideIndex < sliderItems.length -1 ? slideIndex + 1: 0);
  }
};

  return(
    <div className='slider-container'>
      {/* leftarrow */}
      <div className='arrow left' onClick={()=>handleClick("left")}>
          &#10094;
      </div>

{/* slide wrapper */}
<div className='wrapper'  style={{ transform: `translateX(-${slideIndex * 100}vw)` }}>
 {sliderItems.map((item) => (
          <div className="slide" key={item.id}>
            <div className="img-container">
              <img src={item.img} alt={item.title} />
            </div>
          </div>
        ))}
</div>



{/* rightarrow */}
      <div className='arrow right' onClick={()=>handleClick("right")}>
      &#10095;
      </div>
    </div>
  )
};

export default Slider;