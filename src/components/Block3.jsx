import React from 'react'
import red from '../assets/red.png'
import orange from '../assets/orange.png'
import people from '../assets/people.png'


const Block3 = () => {
  return (
    <div className=' py-20 bg-white'>
      <div className='text-center'>
        {/* <div className=''>
          <div className='relative left-400'>
            <img src={red} className='absolute w-[1100px] z-20'></img>z
          </div>
          <div className='relative'>
            <img src={orange} className='absolute w-[1800px] z-10'></img>
          </div>
        </div> */}
        <div>
          <h2 className='text-4xl font-bold text-[#333333] mb-4'>Our Documentation</h2>
          <p className='text-xl text-[#6B6B6B] max-w-2xl mx-auto'>
            See what our profile is like and how we work for your business
          </p>
          <div className='w-full flex flex-col items-center relative'>
            <img src={people} className='w-[1500px] mt-20 z-20'></img>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Block3;