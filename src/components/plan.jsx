
const Plan = () => {
  return (
    <div className='max-w-[1400px] mx-auto py-16 px-4 grid lg:grid-cols-2 gap-8'>
      {/* Left Side - Image Grid */}
      <div className='grid grid-cols-2 grid-rows-6 h-[80vh] gap-2'>
        <img
          className='row-span-3 object-cover w-full h-full rounded-lg shadow-lg transform transition duration-500 hover:scale-105'
          src='https://images.unsplash.com/photo-1506929562872-bb421503ef21?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1368&q=80'
          alt='Trip 1'
        />
        <img
          className='row-span-2 object-cover w-full h-full rounded-lg shadow-lg transform transition duration-500 hover:scale-105'
          src='https://images.unsplash.com/photo-1454391304352-2bf4678b1a7a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=987&q=80'
          alt='Trip 2'
        />
        <img
          className='row-span-2 object-cover w-full h-full rounded-lg shadow-lg transform transition duration-500 hover:scale-105'
          src='https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1772&q=80'
          alt='Trip 3'
        />
        <img
          className='row-span-3 object-cover w-full h-full rounded-lg shadow-lg transform transition duration-500 hover:scale-105'
          src='https://images.unsplash.com/photo-1468413253725-0d5181091126?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80'
          alt='Trip 4'
        />
        <img
          className='row-span-2 object-cover w-full h-full rounded-lg shadow-lg transform transition duration-500 hover:scale-105'
          src='https://images.unsplash.com/photo-1473186578172-c141e6798cf4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1673&q=80'
          alt='Trip 5'
        />
      </div>

      {/* Right Side - Text & Buttons */}
      <div className='flex flex-col justify-center h-full'>
        <h3 className='text-4xl md:text-5xl font-bold mb-4 text-gray-800'>Plan Your Next Trip</h3>
        <p className='text-xl md:text-2xl text-gray-600 py-4'>
          Your journey of a thousand miles starts here. Let's map out your dreams.
        </p>
        <p className='text-gray-500 pb-6'>
          Ready to explore? Let's plan your next adventure. From dreaming to doing: start your journey here. Your next unforgettable trip begins with a single click.
        </p>

        {/* Buttons */}
        <div className='flex flex-wrap gap-4'>
          <button className="border-2 border-black text-black px-5 py-2 rounded-lg font-medium hover:shadow-xl hover:bg-black hover:text-white transition duration-300">
            Learn More
          </button>

          <button className="bg-black text-white px-6 py-2 rounded-2xl font-semibold shadow-md hover:bg-white hover:text-black transition duration-300">
            Book Your Trip
          </button>
        </div>
      </div>
    </div>
  );
};

export default Plan;
