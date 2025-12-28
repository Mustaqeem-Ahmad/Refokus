import React from 'react'

const Stripe = ({val}) => {
  return (
    <div
    className='w-[16.66%] px-4 py-4 border-t border-b border-r border-zinc-600 flex items-center justify-between'>
      <span><img className='h-7' src={val.url} alt="" /></span>
      <span className='font-semibold'>{val.number}</span>
    </div>
  )
}

export default Stripe