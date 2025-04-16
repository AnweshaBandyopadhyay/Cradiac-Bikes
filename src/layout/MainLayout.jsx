import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/footer'
import ScrollToTop from '../components/ScrollToTop'

function MainLayout() {
  return (
   <>
   <ScrollToTop/>
   <Navbar/>
   
   <Outlet/>
   <Footer/>


   </>
  )
}

export default MainLayout