import React from 'react'
import { delay, motion } from "motion/react"
import { useNavigate } from 'react-router-dom'


const Header= () => {

    //const {user, setShowlogin} = useContext(AppContext)
    const navigate = useNavigate()

    const onClickHandler =() =>{
        if(user){
            navigate('/result')
        }else{
            setShowLogin(true)
        }
    }

    return(
        <motion.div className='flex flex-col justify-center items-center text-center my-20'
        initial={{opacity:0.2,y:100}}
        transition={{duration:1}}
        whileInView={{opacity:1,y:0}}
        viewport={{once:true}}
        >
            <motion.div className='text-stone-500 inline-flex text-center gap-2 bg-white px-6 py-1 rounded-full border hover:scale-105 border-neutral-500 transition-all duration-700'
            initial={{opacity:0,y:-20}}
            animate={{opacity:1,y:0}}
            viewport={{delay:0.2, duration:0.8}}
            >
                <p>
                    Best Transform Words into Art 🌟
                </p>
            </motion.div>

            <div className='flex flex-col gap-5 md:gap-14 md:flex-row items-center'>
            <div>
            <motion.h1 className='text-4xl max-w-[300px] sm:text-6xl sm:max-w-[590px] mx-auto mt-10 text-center font-semibold'
            initial={{opacity:0}}
            animate={{opacity:1}}
            transition={{delay:0.4, duration:2}}
            >
                Transform your Prompt into <span className='text-violet-700 font-bold'>Visuals</span> in seconds.
            </motion.h1>

            <motion.p className='text-center max-w-lg mx-auto mt-5'
            initial={{opacity:0,y:-20}}
            animate={{opacity:1,y:0}}
            viewport={{delay:0.2, duration:0.8}}
            >
                Unleash boundless creativity with AI - Trun your thoughts into stunning visual art instantly
            </motion.p>
            </div>
            <img className='w-80 xl:w-96 rounded-lg' src="/src/assets/ai-image Banner.png" alt="" />
            </div>
            <motion.button className='sm:text-lg text-white bg-violet-800 w-auto mt-8 px-12 py-2.5 felx items-center gap-2 rounded-full'
            whileHover={{scale:1.05}}
            whileTap={{scale:0.95}}
            initial={{opacity:0}}
            animate={{opacity:1}}
            transition={{default: {duration:0.5}, opacity : {delay:0.8, duration:1}}}
            onClick ={()=> navigate('/result')}
            >
                Generate images✨
            </motion.button>

            <motion.div className='flex flex-wrap justify-center mt-16 gap-3'>
                {
                    Array(6).fill('').map((item, index)=> (
                        <motion.img 
                        whileHover={{scale:1.05, duration:0.1}}
                        className='rounded hover:scle-105 transition-all duration-300 cursor-pointer max-sm:w-10' src={index % 2===0 ? "/src/assets/panda-img.jpeg" : "/src/assets/cute-cat.jpg"} alt="" width={70}/>
                    ))
                }
            </motion.div>

            <motion.p 
            initial={{opacity:0}}
            animate={{opacity:1}}
            transition={{delay:1.2, duration:0.8}}
            className='mt-2 text-neutral-600'>
                Generated images from T🪄IMg
            </motion.p>

            

        </motion.div>
    )
}

export default Header