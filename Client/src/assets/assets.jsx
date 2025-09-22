import React from 'react'
import burger from './burger-images.jpeg'
import people_1 from './people_1.jpg'
import people_4 from './people_4img.png'
import people_2 from './people_2img.png'
import people_3 from './people_3img.jpg'
import { HiOutlineDownload } from "react-icons/hi";
import { FaMagic } from "react-icons/fa";
import { FaEye } from "react-icons/fa6";

export const assets= {people_1, burger}

export const stepsData = [
    {
      title: 'Describe Your Vision',
      description: 'Type a phrase, sentence, or paragraph that describes the image you want to create.',
      icon: <FaEye className='text-3xl lg:text-2xl md:text-2xl ' />,
    },
    {
      title: 'Watch the Magic',
      description: 'Our AI engine swiftly transforms your text into a high-quality, unique image within seconds.',
      icon: <FaMagic className='text-3xl lg:text-xl md:text-2xl' />,
    },
    {
      title: 'Download & Share',
      description: 'Instantly download your creation or share it directly from our platform. Let your imagination flow and watch it come to life effortlessly.',
      icon: <HiOutlineDownload className='text-6xl lg:text-4xl md:text-4xl'/>,
    },
  ];

  export const testimonialsData = [
    {
        image:people_1,
        name:'Manish Mehta',
        role:'Graphic Designer',
        stars:5,
        text:`Outstanding developer! Built a robust site with perfect functionality. Efficient and detail-oriented.`
    },
    {
        image:people_2,
        name:'Anil Nair',
        role:'TCS',
        stars:4,
        text:`Professional work! Delivered on time, with a polished design and smooth user experience.Efficient and detail-oriented.`
    },
    {
        image:people_3,
        name:'Arjun Sharma',
        role:' Mahinda',
        stars:5,
        text:`Impressive work! Fast loading times, intuitive design, and flawless backend integration. Highly recommend.`
    },
    {
        image:people_4,
        name:'Ravi Patel',
        role:' Self Business',
        stars:4,
        text:`Exceptional web development! Delivered a seamless, responsive site with clean code and great UX. Efficient and detail-oriented.`
    },
]

export const plans = [
    {
      id: 'Basic',
      price: 10,
      credits: 25,
      desc: 'Best for personal use.'
    },
    {
      id: 'Advanced',
      price: 30,
      credits: 70,
      desc: 'Best for business use.'
    },
    {
      id: 'Premier',
      price: 50,
      credits: 150,
      desc: 'Best for enterprise use.'
    },
  ]