import React from 'react'




const Block8 = () => {
  return (
  <div className='w-full py-20 bg-white'>
      <div className='max-w-4xl mx-auto px-8'>
        <div className='text-center mb-16'>
          <h1 className='text-4xl font-bold text-black mb-6'>
            Frequently Ask Question
          </h1>
          <p className='text-xl text-gray-600'>
            Some of our frequently asked questions
          </p>
        </div>
        <div className='space-y-8'>
          <div className='bg-gray-50 rounded-lg p-8'>
            <h3 className='text-2xl font-bold text-black mb-4'>
              What are the services provided to customers?
            </h3>
            <p className='text-lg text-gray-600 leading-relaxed'>
              Hello, we provide various services to help your business grow and develop. We help provide ideas, create designs, develop websites and mobile applications, provide support for the growth of business ideas, to help customers market their products online through the marketplace.
            </p>
          </div>
          <div className='space-y-6'>
            <div className='bg-gray-50 rounded-lg p-6'>
              <h3 className='text-xl font-bold text-black'>
                How can I submit a proposal for cooperation?
              </h3>
            </div>
            <div className='bg-gray-50 rounded-lg p-6'>
              <h3 className='text-xl font-bold text-black'>
                I come from a faraway place, can collaboration be done full time online through several meeting applications?
              </h3>
            </div>
            <div className='bg-gray-50 rounded-lg p-6'>
              <h3 className='text-xl font-bold text-black'>
                How do I get the payment complete?
              </h3>
            </div>
            <div className='bg-gray-50 rounded-lg p-6'>
              <h3 className='text-xl font-bold text-black'>
                How long can the collaboration last?
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Block8;