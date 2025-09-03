import React,{useRef , useState} from 'react'
import Card from './Card'


function Top() {
    const ref = useRef(null);
  return (
    <div ref={ref} className=' h-screen w-full flex-wrap absolute z-[3] flex gap-5 bg-red-500/0'>
    <Card refrence={ref}/>
    </div>
  )
}

export default Top
