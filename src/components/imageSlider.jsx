import React, { useState } from 'react';
import { BsChevronCompactLeft, BsChevronCompactRight } from 'react-icons/bs';
import { RxDotFilled } from 'react-icons/rx';

const ImageSlider = () => {
  const slides = [
    {
      url: 'https://images.unsplash.com/photo-1464093515883-ec948246accb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2659&q=80',
      title: 'Lobster',
    },
    {
      url: 'https://images.unsplash.com/photo-1512132411229-c30391241dd8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80',
      title: 'Sushi',
    },
    {
      url: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80',
      title: 'Pasta',
    },
    {
      url: 'https://images.unsplash.com/photo-1539136788836-5699e78bfc75?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80',
      title: 'Salmon',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? slides.length - 1 : currentIndex - 1);
  };

  const nextSlide = () => {
    setCurrentIndex(currentIndex === slides.length - 1 ? 0 : currentIndex + 1);
  };

  const goToSlide = (slideIndex) => {
    setCurrentIndex(slideIndex);
  };

  return (
    <div className='max-w-[1400px] h-[580px] w-full m-auto py-16 px-4 relative group overflow-hidden rounded-2xl shadow-lg'>
      {/* Slide */}
      <div
        className='w-full h-full bg-center bg-cover duration-700 ease-in-out transform transition-all scale-100 group-hover:scale-105'
        style={{ backgroundImage: `url(${slides[currentIndex].url})` }}
      >
        {/* Overlay Gradient */}
        <div className='w-full h-full bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-2xl flex items-end justify-center'>
          <h2 className='text-white text-3xl md:text-5xl font-bold mb-10 animate-fadeIn'>
            {slides[currentIndex].title}
          </h2>
        </div>
      </div>

      {/* Left Arrow */}
      <div className='absolute top-[50%] -translate-y-1/2 left-5 text-white cursor-pointer p-3 bg-black/30 rounded-full hover:bg-black/50 transition'>
        <BsChevronCompactLeft onClick={prevSlide} size={30} />
      </div>

      {/* Right Arrow */}
      <div className='absolute top-[50%] -translate-y-1/2 right-5 text-white cursor-pointer p-3 bg-black/30 rounded-full hover:bg-black/50 transition'>
        <BsChevronCompactRight onClick={nextSlide} size={30} />
      </div>

      {/* Dots */}
      <div className='flex justify-center absolute bottom-5 w-full'>
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => goToSlide(index)}
            className={`text-2xl cursor-pointer mx-1 transition-transform duration-300 ${
              index === currentIndex ? 'scale-150 text-white' : 'text-gray-400'
            }`}
          >
            <RxDotFilled />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;
