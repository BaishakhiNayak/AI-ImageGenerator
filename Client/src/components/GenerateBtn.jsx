import React from 'react'
import { delay, motion } from "motion/react"
import { useNavigate } from 'react-router-dom'
const GenerateBtn = () => {
  const navigate = useNavigate()

  return (
    <motion.div
     initial={{opacity:0.2, y:100}}
      transition={{duration:1}}
      whileInView={{opacity:1,y:0}}
      viewport={{once:true}}
      className='pb-16 text-center'>
      <h1 className='text-2xl md:text-3xl lg:text-4xl mt-4 font-semibold text-neutral-800 py-6 md:py-16'>See the Magic. Try Now</h1>
      <motion.button className='sm:text-lg text-white bg-red-800 w-auto mt-8 px-12 py-2.5 felx items-center gap-2 rounded-full'
                  whileHover={{scale:1.05}}
                  whileTap={{scale:0.95}}
                  initial={{opacity:0}}
                  animate={{opacity:1}}
                  transition={{default: {duration:0.5}, opacity : {delay:0.8, duration:1}}}
                  onClick={()=> navigate('/buy')}
                  >
                    Subscription ✨
      </motion.button>

    </motion.div>
  )
}

export default GenerateBtn
