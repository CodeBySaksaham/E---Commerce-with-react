const Rooms = () => {
  return (
    <div className='max-w-[1400px] mx-auto my-20 px-4 grid lg:grid-cols-3 gap-6'>
      {/* Text Section */}
      <div className='lg:col-span-1 col-span-2 flex flex-col justify-center lg:pt-20'>
        <h3 className='text-3xl md:text-4xl font-bold mb-4 text-gray-800'>Fine Interior Rooms</h3>
        <p className='text-gray-600 text-lg'>
          Gather, relax, repeat: Living spaces designed for life's moments.
        </p>
      </div>

      {/* Images Grid */}
      <div className='grid grid-cols-2 col-span-2 gap-4'>
        <img
          className='object-cover w-full h-full rounded-lg shadow-lg transform transition duration-500 hover:scale-105'
          src='https://images.unsplash.com/photo-1602002418082-a4443e081dd1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1974&q=80'
          alt='Room 1'
        />
        <img
          className='row-span-2 object-cover w-full h-full rounded-lg shadow-lg transform transition duration-500 hover:scale-105'
          src='https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80'
          alt='Room 2'
        />
        <img
          className='object-cover w-full h-full rounded-lg shadow-lg transform transition duration-500 hover:scale-105'
          src='https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80'
          alt='Room 3'
        />
      </div>
    </div>
  );
};

export default Rooms;
