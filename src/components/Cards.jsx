import React from 'react'
import Card from './Card'

const Cards = () => {
  return (
    <div className='w-full bg-[#1c1c1c]'>
    <div className='max-w-screen-lg mx-auto py-20 flex gap-2 '>
        <Card width= {"basis-1/3"} startProj= {false} para={true} />
        <Card width= {"basis-2/3"} startProj= {true} para={false}   />
    </div>
    </div>
  )
}

export default Cards