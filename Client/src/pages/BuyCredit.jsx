import React from 'react'
import { plans } from '../assets/assets'
import { delay, motion } from "motion/react"

const BuyCredit = () => {
  return (
    <motion.div
    initial={{opacity:0.2, y:100}}
    transition={{duration:1}}
    whileInView={{opacity:1,y:0}}
    viewport={{once:true}}
    className='min-h-[80vh] text-center pt-14 mb-10'
    >
      <button className='bg-white border border-zinc-900 text-black px-10 py-2 rounded-full mb-6'>Our SubScription</button>
      <h1 className='text-center text-3xl font-bold mb-6 sm:mb-10'>Choose the Subscription</h1>
      <div className='flex flex-wrap justify-center gap-6'>
        
        {plans.map((item,index)=>(
          <div key={index} className='bg-white drop-shadow-sm border rounded-lg py-12 px-8 text-gray-600 hover:scale--105 transition-all duration-500 '>
            
            <p className='mt-3 mb-1 font-bold text-center'>{item.id}</p>
            
            <p className='text-sm'>{item.desc}</p>
            <p className='mt-6'><span>${item.id}</span>/ {item.credits}</p>
            
            <button className='w-full bg-violet-800 text-white mt-8 text-sm rounded-full py-2.5 min-w-52'>Purchase</button>
          </div>
        ))}
      </div>
      <div className=' text-center flex justify-center mt-9  '>
        <img src="/src/assets/ai_logo.gif" alt="" width={100} />
      </div>
    </motion.div>
  )
}

export default BuyCredit
