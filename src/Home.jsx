import React from 'react'

function Home({ data, image}) {
  return (
    <div>
      <section >

      <h2 className=' mx-auto text-2xl text-center'>{data}</h2>
      <img src={image} alt="home" className=' h-60 w-64' />
      <p className='text-2xl font-bold bg-blue-300 w-64 text-red-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magni provident perspiciatis ipsam similique. Necessitatibus, rem!</p>
      </section>
    </div>
  )
}

export default Home
