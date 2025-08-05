import React from 'react'

function AboutUs({ image }) {
  return (
    <div>
        <section>
            
      <h3 className='mx-auto text-2xl text-center'>AboutUs Page</h3>
      <img src={image} alt="person" className=' h-64 w-64' />
      <p className=' text-2xl font-bold bg-blue-300 w-64 text-red-600' >Lorem, ipsum dolor sit amet consectetur adipisicing elit. Explicabo, molestias tempore! Amet in doloremque facilis?</p>
        </section>
    </div>
  )
}

export default AboutUs
