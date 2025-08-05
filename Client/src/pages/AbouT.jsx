import React from 'react';

function About() {
  return (
    <div className='py-20 px-4 max-w-6xl mx-auto bg-violet-100 rounded-lg shadow-lg'>
      
      {/* Real Estate Image */}
      <img 
        src="/real-estate.jpg" 
        alt="Luxury Real Estate"
        className="w-full h-64 object-cover rounded-lg mb-6 shadow-md"
      />

      <h1 className='text-4xl font-bold mb-6 text-slate-800 text-center'>
        About Star Estate
      </h1>
      
      <p className='mb-6 text-lg text-slate-700 leading-relaxed'>
        Star Estate is a premier real estate agency dedicated to helping individuals and families find their dream homes and investment properties. With years of industry expertise, we specialize in buying, selling, and renting top-tier residential and commercial properties across prime locations.
      </p>

      <h2 className='text-2xl font-semibold mb-4 text-slate-800'>Our Mission</h2>
      <p className='mb-6 text-lg text-slate-700 leading-relaxed'>
        At Star Estate, our mission is to provide a seamless and stress-free real estate experience for our clients. We strive to deliver expert guidance, personalized service, and market-driven insights to help you make the best real estate decisions. Whether you're a first-time homebuyer, an investor, or looking to sell your property, our team is here to assist you every step of the way.
      </p>

      <h2 className='text-2xl font-semibold mb-4 text-slate-800'>Why Choose Us?</h2>
      <ul className='list-disc list-inside text-lg text-slate-700 leading-relaxed mb-6'>
        <li>✅ <strong>Experienced & Professional Agents</strong> – Our team has extensive knowledge of the local market, ensuring you get the best deals.</li>
        <li>✅ <strong>Wide Property Listings</strong> – We offer a diverse range of properties, from luxury homes to affordable rentals.</li>
        <li>✅ <strong>Client-Centered Approach</strong> – We prioritize transparency, trust, and excellence in every transaction.</li>
        <li>✅ <strong>Market Insights & Expert Advice</strong> – We provide valuable data-driven insights to help you make informed decisions.</li>
      </ul>

      <h2 className='text-2xl font-semibold mb-4 text-slate-800'>Let’s Find Your Perfect Property</h2>
      <p className='text-lg text-slate-700 leading-relaxed'>
        Whether you're looking for your dream home, an investment opportunity, or a place to rent, <strong>Star Estate</strong> is your trusted real estate partner. Contact us today and let us help you find the perfect property that meets your needs and lifestyle.
      </p>
    </div>
  );
}

export default About;
