import React from 'react'
import ronald from '../assets/ronald.png'
import guy from '../assets/guy.png'
import kristin from '../assets/kristin.png'
import robert from '../assets/robert.png'
import savan from '../assets/savan.png'
import court from '../assets/court.png'
import stars from '../assets/stars.png'

const Block9 = () => {
  return (
    <div className='w-full py-20div mb-4 font-medium'>
      <div className='text-center mb-16'>
        <h2 className='text-xl font-bold text-red-500   mb-4'>Testimonials</h2>
        <p className='text-4xl text-[#6B6B6B] max-w-2xl mx-auto'>
          Some testimonials from our customers
        </p>

      </div>
      
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-8'>
              <div className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col items-center justify-center'>
             <img src={ronald}></img>
                <h3 className='text-2xl font-bold text-[#333333] mb-4'>Ronald Richards</h3>
                     <p className='text-lg text-gray-600 mb-8'>
            Google inc.
          </p>
                <p className='text-[#6B6B6B] text-lg leading-relaxed'>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
                </p>
                  <img src={stars}></img>
              </div>
      
              <div className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col items-center justify-center'>
        <img src={guy}></img>
                <h3 className='text-2xl font-bold text-[#333333] mb-4'>Guy Hawkins</h3>
                     <p className='text-lg text-gray-600 mb-8'>
            Paypal inc.
          </p>
                <p className='text-[#6B6B6B] text-lg leading-relaxed'>
                   Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
                </p>
                <img src={stars}></img>
              </div>
      
              <div className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col items-center justify-center'>
                  <img src={kristin}></img>
                <h3 className='text-2xl font-bold text-[#333333] mb-4'>Kristin Watson</h3>
                     <p className='text-lg text-gray-600 mb-8'>
            Microsoft inc.
          </p>
                <p className='text-[#6B6B6B] text-lg leading-relaxed'>
                 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
                </p>
                <img src={stars}></img>
              </div>
      
              <div className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col items-center justify-center'>
                <img src={robert}></img>
                <h3 className='text-2xl font-bold text-[#333333] mb-4'>Robert Fox</h3>
                     <p className='text-lg text-gray-600 mb-8'>
            Facebook inc.
          </p>
                <p className='text-[#6B6B6B] text-lg leading-relaxed'>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
                </p>
                <img src={stars}></img>
              </div>
      
              <div className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col items-center justify-center'>
                   <img src={savan}></img>
                <h3 className='text-2xl font-bold text-[#333333] mb-4'>Savannah Nguyen</h3>
                     <p className='text-lg text-gray-600 mb-8'>
            Twitter inc.
          </p>
                <p className='text-[#6B6B6B] text-lg leading-relaxed'>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
                </p>
                <img src={stars}></img>
              </div>
      
              <div className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col items-center justify-center'>
                    <img src={court}></img>
                <h3 className='text-2xl font-bold text-[#333333] mb-4'>Courtney Henry</h3>
                     <p className='text-lg text-gray-600 mb-8'>
            Apple inc.
          </p>
                <p className='text-[#6B6B6B] text-lg leading-relaxed'>
                   Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
                </p>
                <img src={stars}></img>
              </div>
            </div>
          </div>
        );
      };

export default Block9
