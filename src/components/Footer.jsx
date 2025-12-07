
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import { TiSocialPinterest } from 'react-icons/ti';

const Footer = () => {
  const links = {
    Solutions: ['Travel', 'Booking', 'Flights', 'Cruises', 'Ground'],
    Support: ['Pricing', 'Documentation', 'Tours', 'Refunds'],
    Company: ['About', 'Blog', 'Jobs', 'Press', 'Partners'],
    Legal: ['Claims', 'Privacy', 'Terms', 'Policies', 'Conditions'],
  };

  return (
    <div className='w-full bg-gray-900 text-gray-300 mt-24'>
      {/* Top Section */}
      <div className='max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-6 border-b border-gray-700 py-10 px-4 gap-6'>
        {Object.keys(links).map((section, idx) => (
          <div key={idx}>
            <h6 className='font-bold uppercase mb-4'>{section}</h6>
            <ul>
              {links[section].map((item, i) => (
                <li
                  key={i}
                  className='py-1 cursor-pointer hover:text-white transition-colors duration-200'
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Newsletter */}
        <div className='col-span-2'>
          <h6 className='font-bold uppercase mb-4'>Subscribe to our Newsletter</h6>
          <p className='mb-4 text-gray-400'>
            The latest deals, articles, and resources sent to your inbox weekly.
          </p>
          <form className='flex flex-col sm:flex-row gap-2'>
            <input
              type='email'
              placeholder='Enter your email'
              className='w-full p-3 rounded-md text-gray-900 focus:outline-none'
            />
            <button className='bg-white text-black px-6 py-3 rounded-md font-semibold hover:bg-black hover:text-white transition duration-300'>
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Section */}
      <div className='flex flex-col sm:flex-row items-center justify-between max-w-[1400px] mx-auto px-4 py-6 text-gray-500'>
        <p>© 2025 Experiences. All rights reserved</p>
        <div className='flex gap-4 mt-4 sm:mt-0 text-2xl'>
          <FaFacebook className='hover:text-white cursor-pointer transition duration-200' />
          <FaInstagram className='hover:text-white cursor-pointer transition duration-200' />
          <FaTwitter className='hover:text-white cursor-pointer transition duration-200' />
          <TiSocialPinterest className='hover:text-white cursor-pointer transition duration-200' size={30} />
        </div>
      </div>
    </div>
  );
};

export default Footer;
