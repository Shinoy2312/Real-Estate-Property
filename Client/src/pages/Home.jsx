import React, { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaMapMarkerAlt,
  FaBed,
  FaBath,
  FaParking,
  FaChair,
} from "react-icons/fa";
import { UserContext } from "../Context/UserContext";

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const [loginMessage, setLoginMessage] = useState(null);

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:8000/listing/showlist");
      setListings(response.data.data || []);
    } catch (error) {
      console.error("Error fetching listings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (id) => {
    if (!user) {
      setLoginMessage(id);
      setTimeout(() => {
        setLoginMessage(null);
        navigate("/sign-in");
      }, 2000);
    } else {
      navigate(`/listing/${id}`);
    }
  };

// Auto-play effect
useEffect(() => {
  const interval = setInterval(() => {
    setCurrentSlide((prev) => (prev === 2 ? 0 : prev + 1));
  }, 5000);
  return () => clearInterval(interval);
}, []);


  return (
    <div>
      
      {/* Hero Section */}
      <div className="flex flex-col items-center gap-6 mt-15 max-w-6xl mb-10 mx-auto text-center ">
      <h1 className="text-slate-700 font-extrabold text-3xl lg:text-6xl leading-tight tracking-wide drop-shadow-md">
          Find your next <span className="text-slate-500">perfect</span>
          <br /> place with Star-Estate
        </h1>
       
      </div>
    {/* Carousel Section */}
<div className="relative w-full h-[500px] overflow-hidden mb-20 rounded-xl shadow-xl">
  <div
    className="flex transition-transform duration-1000 ease-in-out"
    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
  >
    {[
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      "https://images.unsplash.com/photo-1599423300746-b62533397364",
      "https://images.unsplash.com/photo-1572120360610-d971b9d7767c",
    ].map((img, idx) => (
      <div key={idx} className="relative min-w-full h-[500px]">
        <img
          src={img}
          alt={`Slide ${idx}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>
    ))}
  </div>

  {/* Controls */}
  <button
    onClick={() => setCurrentSlide((prev) => (prev === 0 ? 2 : prev - 1))}
    className="absolute left-5 top-1/2 transform -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full shadow-lg transition"
  >
    &#8592;
  </button>
  <button
    onClick={() => setCurrentSlide((prev) => (prev === 2 ? 0 : prev + 1))}
    className="absolute right-5 top-1/2 transform -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full shadow-lg transition"
  >
    &#8594;
  </button>

  {/* Slide Indicators */}
  <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex gap-2">
    {[0, 1, 2].map((idx) => (
      <button
        key={idx}
        onClick={() => setCurrentSlide(idx)}
        className={`w-3 h-3 rounded-full ${
          currentSlide === idx ? "bg-white" : "bg-white/50"
        } transition-all duration-300`}
      />
    ))}
  </div>
</div>

<div className="flex flex-col items-center gap-4 mb-10">
  <p className="text-gray-500 text-base lg:text-lg max-w-2xl leading-relaxed text-center">
    Sahand Estate is the best place to find your next perfect place to live. <br />
    We have a wide range of properties for you to choose from.
  </p>
  <Link
    to={"/search"}
    className="text-blue-800 font-bold text-lg hover:underline transition-all duration-300 transform hover:scale-105"
  >
    Let's get started...
  </Link>
</div>



      {/* Listings Section */}
      <div className="max-w-8xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6 text-slate-700">
          Latest Real-Estates
        </h2>

        {/* Loading State */}
        {loading ? (
          <p className="text-center text-gray-500 text-lg font-semibold">
            Loading listings...
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {listings.length > 0 ? (
              listings.map((listing) => (
                <div
                  key={listing._id}
                  className="relative bg-white shadow-lg rounded-lg overflow-hidden border transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
                >
                  {/* Image Section */}
                  <div className="relative overflow-hidden">
                    <img
                      src={listing.imageUrls?.[0]}
                      alt="Listing"
                      className="h-[300px] w-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                    <div className="absolute top-2 left-2 bg-red-900 text-white px-3 py-1 rounded-md text-xs">
                      {listing.type === "rent" ? "For Rent" : "For Sale"}
                    </div>
                    {listing.offer && (
                      <div className="absolute top-2 right-2 bg-green-900 text-white px-3 py-1 rounded-md text-xs">
                        ${listing.regularPrice - listing.discountPrice} OFF
                      </div>
                    )}
                  </div>

                  {/* Details Section */}
                  <div className="p-4 flex flex-col gap-3">
                    <h3 className="text-xl font-semibold text-slate-700">
                      {listing.name}
                    </h3>
                    <p className="flex items-center gap-2 text-slate-500 text-sm">
                      <FaMapMarkerAlt className="text-green-700" /> {listing.address}
                    </p>
                    <ul className="text-green-900 font-semibold text-sm flex flex-wrap items-center gap-4 sm:gap-6">
                      <li className="flex items-center gap-1">
                        <FaBed className="text-lg" />
                        {listing.bedrooms} bed(s)
                      </li>
                      <li className="flex items-center gap-1">
                        <FaBath className="text-lg" />
                        {listing.bathrooms} bath(s)
                      </li>
                      <li className="flex items-center gap-1">
                        <FaParking className="text-lg" />
                        {listing.parking ? "Parking spot" : "No Parking"}
                      </li>
                      <li className="flex items-center gap-1">
                        <FaChair className="text-lg" />
                        {listing.furnished ? "Furnished" : "Unfurnished"}
                      </li>
                    </ul>

                    {/* View Details Button */}
                    <button
                      onClick={() => handleViewDetails(listing._id)}
                      className="bg-slate-600 text-white rounded-lg uppercase hover:opacity-75 p-3 text-center block mt-3"
                    >
                      View Details
                    </button>

                    {/* Login Alert (Standardly Positioned Below the Button) */}
                    {loginMessage === listing._id && (
                      <p className="mt-2 text-center text-red-500 font-semibold py-2 px-3">
                      ⚠ Please login first!
                    </p>
                    
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500">No listings available</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
