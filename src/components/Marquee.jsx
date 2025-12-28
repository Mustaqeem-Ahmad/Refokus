import React from 'react'
import { motion } from "motion/react";

const Marquee = ({imagesurl,direction}) => {
  return (
    <div className='flex py-3 w-full overflow-hidden gap-5'>
      

      <motion.div  
      initial={{ x: direction === "left" ? "0" : "-100%" }}
      animate={{ x: direction === "left" ? "-100%" : "0" }}
      transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
      className="flex flex-shrink-0 gap-40 py-5 pr-40"
      >
        {imagesurl.map((url,index)=> <img className='h-12' key={index} src={url} />)}
        

      </motion.div>
      <motion.div  
      initial={{ x: direction === "left" ? "0" : "-100%" }}
      animate={{ x: direction === "left" ? "-100%" : "0" }}
      transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
      className="flex flex-shrink-0 gap-40 py-5 pr-40"
      >
        {imagesurl.map((url,index)=> <img className='h-12' key={index} src={url} />)}
        

      </motion.div>
      
    </div>
  )
}

export default Marquee