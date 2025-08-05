import React from 'react'

function Service({ image }) {
  return (
    <div>
        <section>

      <h3 className='mx-auto text-2xl text-center'>This is the Service Page</h3>
      <img src={image} alt="service" className=' h-64 w-64'  />
      <p className=' text-2xl font-bold bg-blue-300 w-64 text-red-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid, necessitatibus minus id cumque repellendus eum?</p>
        </section>
    </div>
  )
}

export default Service
