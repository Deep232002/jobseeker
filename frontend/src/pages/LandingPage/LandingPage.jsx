import React from 'react'
import Navbar from '../../componets/Navbar'
import Home from '../../componets/Home'
import Categories from '../../componets/Categories'
import Features from '../../componets/Features'
import Footer from '../../componets/Footer'
import Success from '../../componets/Success'
import Analytics from '../../componets/Analytics'
import Companies from '../../componets/Companies'

const LandingPage = () => { 
  return (
    <div>

        <Navbar/>
     <Home />
     <Companies/>
      <Categories />
      {/* <Features /> */}
      {/* <Success/> */}
      <Analytics/>
      <Footer />
    </div>
  )
}

export default LandingPage
