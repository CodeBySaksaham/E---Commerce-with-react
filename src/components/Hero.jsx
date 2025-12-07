

const Hero = () => {
  return (
    <div className='w-full h-screen relative overflow-hidden'>
      {/* Background Image */}
      <img
        className='w-full h-full object-cover transform transition duration-700 hover:scale-105'
        src='https://images.pexels.com/photos/38238/maldives-ile-beach-sun-38238.jpeg'
        alt='Beach'
      />

      {/* Overlay */}
      <div className='absolute top-0 left-0 w-full h-full bg-black/40'></div>

      {/* Text Content */}
      <div className='absolute top-0 w-full h-full flex flex-col justify-center items-start px-4 md:px-16'>
        <p className='text-white text-lg md:text-xl font-semibold animate-fadeInDown'>
          All Inclusive
        </p>
        <h1 className='text-5xl md:text-7xl font-bold text-white drop-shadow-2xl mt-2 mb-4 animate-fadeInUp'>
          Private Beaches & Getaways
        </h1>
        <p className='max-w-[600px] text-xl text-white drop-shadow-md mb-6 animate-fadeInUp delay-200'>
          Plan your trip with experiences in a budget-friendly way
        </p>
        <button className="bg-white text-black px-6 py-3 rounded-2xl font-semibold shadow-lg hover:bg-black hover:text-white transition duration-300 transform hover:scale-105">
          Reserve Now
        </button>
      </div>
    </div>
  );
};

export default Hero;
