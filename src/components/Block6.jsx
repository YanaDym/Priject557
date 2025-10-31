import React from 'react'
import words from '../assets/words.png'


const Block6 = () => {
  return (
    <div className='w-full py-20 bg-white'>
      <div className='max-w-7xl mx-auto px-8'>
        <div className='text-center mb-8'>
          <div className='text-xl text-red-500 mb-4 font-medium'>
            Some of our great customers
          </div>
          
          <div className='text-4xl font-bold text-black uppercase mb-12'>
            Some of companies we have worked with
          </div>
        </div>

        <div className='flex justify-center items-center w-full max-w-5xl mx-auto p-8 border-2 border-gray-300 rounded-xl bg-gray-50 min-h-[400px]'>
          <img src={words} alt="Companies we worked with" className='max-w-full max-h-full object-contain' />
        </div>
      </div>
    </div>
  );
};

export default Block6;