import React from 'react'
//  import Navbar from './components/Navbar'
 import Hero from '../components/hero'
 import Carousel from '../components/Carousel'
 import Ourbikes from '../components/Ourbikes'
 import Customer from '../components/customer'
 import Feature from '../components/feature'
 import Footer from '../components/footer'

const homePage = () => {
  return (
    <div className='mx-[120px]'>
    <Hero/>
    <Carousel/>
    <Ourbikes/>
    <Customer/>
    <Feature/>
    



    </div>
  )
}

export default homePage