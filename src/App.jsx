import React from 'react'
import Navbar from './components/Navbar'
import Work from './components/Work'
import Strips from './components/Stripes'
import Products from './components/Products'
import Marquees from './components/Marquees'
import Cards from './components/Cards'
import Footer from './components/Footer'
import LocomotiveScroll from 'locomotive-scroll';





const App = () => {
  const locomotiveScroll = new LocomotiveScroll();
  return (
    <div className='w-full h-screen  font-["Satoshi_Variable"] text-white'>
      <Navbar/>
      <Work/>
      <Strips/>
      <Products/>
      <Marquees/>
      <Cards/>
      <Footer/>
      
    </div>
  )
}

export default App




// locomotive 5 import krna hai website se

// framer motion install karna hai 