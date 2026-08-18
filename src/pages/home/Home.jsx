import React from 'react'
import PromoBanner from '../../components/promobanner/Promobanner'
import HeroBanner from '../../components/herobanner/HeroBanner'
import GridShowcase from '../../components/gridshowcase/GridShowcase'
import Slider from '../../components/slider/Slider'
import ProductCard from '../../components/gitCard/ProductCard'
import { products } from "../../../data";
import "./Home.scss"

const Home = () => {
  return (
    <div className='main-container'>
      <PromoBanner></PromoBanner>
      <HeroBanner></HeroBanner>
      <br />
      <GridShowcase></GridShowcase>
      <br />
      <Slider></Slider>
      <br /><br /><br />
      <button>All Products</button>
      <div className="productsContainer">
      {products.map((item) =>(
        <ProductCard key={item.id} item={item} />
      ))}
      </div>  
    </div>
  )
}

export default Home


