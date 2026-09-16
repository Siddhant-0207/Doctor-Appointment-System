import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div className='md:mx-10 mt-40'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 text-sm'>
        
        {/* Left Section */}
        <div>
          <div className='flex items-center gap-2 mb-5'>
            <div className='w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl'>P</div>
            <span className='font-bold text-xl tracking-wide text-gray-900'>Prescripto</span>
          </div>
          <p className='w-full md:w-2/3 text-gray-600 leading-6'>
            Prescripto is a modern platform designed to make booking doctor appointments seamless and efficient. 
            Our goal is to connect patients with top-rated medical professionals in their area, ensuring quality healthcare is just a click away.
          </p>
        </div>

        {/* Center Section */}
        <div>
          <p className='text-xl font-medium mb-5 text-gray-900'>COMPANY</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <Link to='/' className='hover:text-primary transition-colors'>Home</Link>
            <Link to='/about' className='hover:text-primary transition-colors'>About us</Link>
            <Link to='/contact' className='hover:text-primary transition-colors'>Contact us</Link>
            <Link to='/privacy' className='hover:text-primary transition-colors'>Privacy policy</Link>
          </ul>
        </div>

        {/* Right Section */}
        <div>
          <p className='text-xl font-medium mb-5 text-gray-900'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>+1-212-456-7890</li>
            <li>support@prescripto.com</li>
          </ul>
        </div>
      </div>
      
      {/* Copyright */}
      <div>
        <hr className='border-gray-200' />
        <p className='py-5 text-sm text-center text-gray-600'>
          Copyright 2026 © Prescripto - All Right Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
