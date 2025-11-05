import React from 'react'
import Navbar from '../../Shared/Navbar/Navbar'
import Home from '../../Pages/Home/Home'
import Food_item from '../../Pages/Food_item/Food_item'
import Food_Page from '../../Pages/Food_Page/Food_Page'
import About from '../../Pages/About/About'
import Popular_dish from '../../Pages/Popular_dish/Popular_dish'
import Pizza_page from '../../Pages/Pizza_page/Pizza_page'
import FoodMenu from '../../Pages/FoodMenu/FoodMenu'
import ScrollingDishes from '../../Pages/ScrollingDishes/ScrollingDishes'
import OfferSection from '../../Pages/OfferSection/OfferSection'
import OurChef from '../../Pages/OurChef/OurChef'
import ScrollLogos from '../../Pages/ScrollLogos/ScrollLogos'
import TestimonialSection from '../../Pages/TestimonialSection/TestimonialSection'
import ScrolDishes from '../../Pages/ScrolDishes/ScrolDishes'
import FoodNews from '../../Pages/FoodNews/FoodNews'
import InstaGallery from '../../Pages/InstaGallery/InstaGallery'
import Footer from '../../Shared/Footer/Footer'

const Index = () => {
  return (
    <>
    {/* <Navbar/> */}
    <Home/>
    <Food_item/>
    <Food_Page/>
    <About/>
    <Popular_dish/>
    <Pizza_page/>
    <FoodMenu/>
    <ScrollingDishes/>
    <OfferSection/>
    <OurChef/>
    <ScrollLogos/>
    <TestimonialSection/>
    <ScrolDishes/>
    <FoodNews/>
    <InstaGallery/>
    <Footer/>
    

   </>
  )
}

export default Index