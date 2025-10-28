import React from 'react'

const Block2 = () => {
    return (
        <div className='w-full min-h-screen py-20 px-4 bg-gray-50'>
            <div className='max-w-6xl mx-auto'>

                <div className='text-center mb-16'>
                    <h2 className='text-4xl md:text-5xl font-bold text-[#333] mb-4'>
                        Our Services
                    </h2>
                    <p className='text-lg md:text-xl text-[#6B6B6B] max-w-2xl mx-auto leading-relaxed'>
                        The various services we provide to make your business more powerful
                    </p>
                </div>
            </div>


            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {services.map((service, index) => (
                    <div
                        key={index}
                        className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100'
                    >
                        <h3 className='text-2xl font-bold text-[#333] mb-4'>
                            {service.title}
                        </h3>
                        <p className='text-[#6B6B6B] leading-relaxed'>
                            {service.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}




export default Block2
