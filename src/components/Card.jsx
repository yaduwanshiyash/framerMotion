import React from 'react'
import { FaRegFileAlt } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import { motion } from "framer-motion"

function Card(refrence) {
  return (
    <>
      <motion.div drag dragConstraints={{ left: 0, right: 1300, top:0,bottom:460 }} whileDrag={{scale:1.1}} dragElastic={0.2} dragTransition={{bounceStiffness: 100, bounceDamping: 10}} className=" w-48 h-52 bg-zinc-700 rounded-[25px] px-5 py-8 text-white absolute overflow-hidden">
      <FaRegFileAlt />
      <p className=' mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla.</p>
      <div className=' flex items-center justify-between mt-4'>
        <h3>0.9MB</h3>
        <FiDownload />
      </div>
      <div className=' w-full py-1  bg-green-500 absolute bottom-0 left-0 flex items-center justify-center'>
        <h3>download now</h3>
      </div>
      </motion.div>
      <motion.div drag dragConstraints={{ left: 0, right: 1300, top:0,bottom:460 }} whileDrag={{scale:1.1}} dragElastic={0.2} dragTransition={{bounceStiffness: 100, bounceDamping: 5}} className=" w-48 h-52 bg-zinc-700 rounded-[25px] px-5 py-8 text-white absolute overflow-hidden">
      <FaRegFileAlt />
      <p className=' mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla.</p>
      <div className=' flex items-center justify-between mt-4'>
        <h3>0.9MB</h3>
        <FiDownload />
      </div>
      <div className=' w-full py-1  bg-green-500 absolute bottom-0 left-0 flex items-center justify-center'>
        <h3>download now</h3>
      </div>
      </motion.div>
    </>
  )
}

export default Card
