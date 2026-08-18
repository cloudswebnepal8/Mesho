import React from 'react'
import "./Product.scss"
const Product = () => {
  return (
    <div className='products'>
       <div className='containerr'>
        <span className='breadcrumbs'>All Available Products</span>
        <p>Add to your cart</p>
        <div className="left"></div>
        <div className="right">
          <span className='sortBy'>SortBy</span>
        </div>
       </div>
    </div>
  )
}
export default Product
