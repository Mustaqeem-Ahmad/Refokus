import React from 'react'
import Button from './Button'

const Product = ({item,mover,count}) => {
  return (
    <div className='w-full py-20 h-[23rem] '>
        <div onMouseEnter={()=>{mover(count)}} className=' max-w-screen-lg mx-auto flex items-center justify-between'>
            <h1 className='text-5xl capitalize font-medium'>{item.title}</h1>
            <div className='details w-1/3'>
                <p className='mb-8'>{item.description}</p>
                <div className='flex items-center gap-4'>
                {item.live && <Button/>}
                {item.case && <Button title="Case Study"/>}
                </div>
                
            </div>
        </div>
    </div>
  )
}

export default Product