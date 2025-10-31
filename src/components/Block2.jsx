import React from 'react'
import fire from '../assets/fire.svg'
import dis from '../assets/dis.svg'
import comp from '../assets/comp.svg'
import tel from '../assets/tel.svg'
import dom from '../assets/dom.svg'
import ctolb from '../assets/ctolb.svg'




const Block2 = () => {
  return (
    <div className='w-full py-20 bg-white'>
      <div className='text-center mb-16'>
        <h2 className='text-4xl font-bold text-[#333333] mb-4'>Our Services</h2>
        <p className='text-xl text-[#6B6B6B] max-w-2xl mx-auto'>
          The various services we provide to make your business more powerful
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-8'>
        <div className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col items-center justify-center'>
            <img src={fire}></img>
          <h3 className='text-2xl font-bold text-[#333333] mb-4'>Ideate</h3>
          <p className='text-[#6B6B6B] text-lg leading-relaxed'>
            We help you develop creative ideas so that your business can grow more rapidly
          </p>
        </div>

        <div className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100'>
            <img src={dis}></img>
          <h3 className='text-2xl font-bold text-[#333333] mb-4'>Design</h3>
          <p className='text-[#6B6B6B] text-lg leading-relaxed'>
            We provide services with the best designs than our designer team for your business
          </p>
        </div>

        <div className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100'>
            <img src={comp}></img>
          <h3 className='text-2xl font-bold text-[#333333] mb-4'>Web Development</h3>
          <p className='text-[#6B6B6B] text-lg leading-relaxed'>
            We help develop company websites to be more professional and attractive
          </p>
        </div>

        <div className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100'>
            <img src={tel}></img>
          <h3 className='text-2xl font-bold text-[#333333] mb-4'>App Development</h3>
          <p className='text-[#6B6B6B] text-lg leading-relaxed'>
            We help develop company mobile apps to be more professional and attractive
          </p>
        </div>

        <div className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100'>
            <img src={dom}></img>
          <h3 className='text-2xl font-bold text-[#333333] mb-4'>Business Growth</h3>
          <p className='text-[#6B6B6B] text-lg leading-relaxed'>
            We also provide services by providing input for your business growth
          </p>
        </div>

        <div className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100'>
            <img src={ctolb}></img>
          <h3 className='text-2xl font-bold text-[#333333] mb-4'>Digital marketing</h3>
          <p className='text-[#6B6B6B] text-lg leading-relaxed'>
            We also help you market your products through an online marketplace
          </p>
        </div>
      </div>
    </div>
  );
};

export default Block2