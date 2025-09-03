import React from 'react'
import Background from './components/Background'
import Top from './components/Top'

function App() {
  return (
    <>
    <Top />
    <div className=' w-full h-screen relative bg-zinc-800 items-center justify-center flex'>
      <Background />
    </div>
    </>
  )
}

export default App
