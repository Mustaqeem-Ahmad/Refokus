import React from 'react'
import { IoIosReturnRight } from "react-icons/io";

const Button = ({title = "Get Started"}) => {
  return (
    <div className=' w-30 px-4  py-1 text-black rounded-full bg-white flex items-center justify-between'><span className='text-xs'>{title} </span><IoIosReturnRight /></div>
  )
}

export default Button