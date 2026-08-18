import React from 'react'
import {Link} from "react-router-dom"
import "./ProductCard.scss"
const ProductCard = ({item}) => {
  return (
    
  // <Link to="/product/123">
  
    <div className='productCard'>   
      <img src={item?.img} alt="" />
      <div className="info">
        <div className="user">
       <span>{item.username}</span>
        </div>
        <p>{item?.desc}</p>
        <div className="star">
          <img src="./img/5stars.png" alt="" />
          <span>{item?.star}</span>
        </div>
      </div>
      <hr />
      <div className="details">
        <div className="price">
          <span>Starting At</span>
          <h2>${item?.price}</h2>
        </div>
        <button className="add-to-cart" aria-label="Add to cart"></button>
      </div>
      
    </div>
  // </Link>
  )
}
export default ProductCard
