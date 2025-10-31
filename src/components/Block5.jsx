import React from 'react'
import many from '../assets/many.png'

const Block5 = () => {
  return (
    <div className='w-full py-20 bg-white'>
      <div className='max-w-7xl mx-auto px-8'>
        <div className='text-center mb-8'>
          <div className='text-xl text-red-500 mb-4 font-medium'>
            Working space
          </div>
          
          <div className='text-4xl font-bold text-black uppercase mb-12'>
            Let's meet our interior room decoration
          </div>
        </div>

        <div className='flex justify-center items-center w-full max-w-5xl mx-auto p-8 border-2 border-gray-300 rounded-xl bg-gray-50 min-h-[400px]'>
          <img src={many} alt="Interior room decoration" className='max-w-full max-h-full object-contain' />
        </div>
      </div>
    </div>
  );
};

export default Block5;