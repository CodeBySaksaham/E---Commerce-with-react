

const Offers = () => {
  const offerList = [
    'Booking Incentives',
    'Competitive Rates',
    'Book With Flexibility',
    'Trip Insurance'
  ];

  return (
    <div className='max-w-[1000px] mx-auto px-4 py-16 grid sm:grid-cols-2 md:grid-cols-4 gap-6'>
      {offerList.map((offer, index) => (
        <div
          key={index}
          className='bg-white shadow-lg rounded-xl p-6 flex justify-center items-center text-center font-semibold text-gray-700 hover:shadow-2xl hover:scale-105 transition duration-300 cursor-pointer'
        >
          {offer}
        </div>
      ))}
    </div>
  );
};

export default Offers;
