import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaMapMarkerAlt, FaBed, FaBath, FaParking, FaChair, FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

function ListingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);

  useEffect(() => {
    fetchListing();
  }, []);

  const fetchListing = async () => {
    try {
      const storedToken = localStorage.getItem("access_token");
      const response = await axios.get(`http://localhost:8000/listing/showlist/${id}`, {
        headers: { Authorization: `Bearer ${storedToken}` },
      });

      if (response.data.status) {
        setListing(response.data.data);
      } else {
        console.error("Listing not found");
      }
    } catch (error) {
      console.error("Error fetching listing details:", error);
    }
  };

  if (!listing) return <p className="text-center text-gray-500">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white shadow-lg rounded-lg">
      {/* Display main image as cover */}
      <div className="w-full h-[400px] bg-gray-300 flex items-center justify-center rounded-lg shadow-md overflow-hidden">
        {listing.imageUrls && listing.imageUrls.length > 0 ? (
          <img src={listing.imageUrls[0]} alt="Property" className="w-full h-full object-cover" />
        ) : (
          <span>No Image Available</span>
        )}
      </div>

      {/* Thumbnail Images */}
      <div className="grid grid-cols-3 gap-4 mt-4">
        {listing.imageUrls && listing.imageUrls.length > 1 &&
          listing.imageUrls.slice(1).map((imageUrl, index) => (
            <div key={index} className="h-[100px] bg-gray-300 flex items-center justify-center rounded-lg shadow-md overflow-hidden">
              <img src={imageUrl} alt={`Thumbnail ${index}`} className="w-full h-full object-cover" />
            </div>
          ))}
      </div>

      {/* Details */}
      <div className="mt-6 p-6 bg-gray-50 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-gray-800">{listing.name}</h2>
        <p className="flex items-center gap-2 text-gray-600 text-lg mt-2">
          <FaMapMarkerAlt className="text-green-700" /> {listing.address}
        </p>

        {/* Description */}
        <div className="mt-4 border-t pt-4">
          <h3 className="text-xl font-semibold text-gray-700">Description</h3>
          <p className="text-gray-600 mt-2 leading-relaxed">{listing.description}</p>
        </div>

        {/* Property Details */}
        <ul className="text-gray-900 font-semibold text-lg flex flex-wrap items-center gap-6 mt-4 border-t pt-4">
          <li className="flex items-center gap-2">
            <FaBed className="text-2xl text-blue-500" /> {listing.bedrooms} bed(s)
          </li>
          <li className="flex items-center gap-2">
            <FaBath className="text-2xl text-blue-500" /> {listing.bathrooms} bath(s)
          </li>
          <li className="flex items-center gap-2">
            <FaParking className="text-2xl text-blue-500" /> {listing.parking ? "Parking available" : "No Parking"}
          </li>
          <li className="flex items-center gap-2">
            <FaChair className="text-2xl text-blue-500" /> {listing.furnished ? "Furnished" : "Unfurnished"}
          </li>
        </ul>

        {/* Price */}
        <div className="mt-6 border-t pt-4">
          <p className="text-3xl font-bold text-gray-800">
            ${listing.offer ? listing.regularPrice - listing.discountPrice : listing.regularPrice}
            {listing.offer && (
              <span className="text-red-500 text-lg ml-2 line-through opacity-70">
                ${listing.regularPrice}
              </span>
            )}
          </p>
          {listing.offer && <p className="text-sm text-green-600 font-semibold">Save ${listing.discountPrice}!</p>}
        </div>
      </div>

      {/* Buttons at the Bottom */}
      <div className="mt-8 flex justify-between items-center">
        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 bg-gray-400 text-gray-900 px-4 py-2 rounded-full text-sm font-medium shadow-md transition-transform transform hover:scale-105"
        >
          <FaArrowLeft className="text-gray-900" /> Back to Home
        </button>

        {/* Contact Button */}
        <Link
  to="/contact"
  state={{ propertyName: listing.name }} // Pass property name
  className="bg-gray-700 text-white py-3 px-6 rounded-lg text-lg font-semibold shadow-md transition-transform transform hover:scale-105"
>
  Contact Owner
</Link>

      </div>
    </div>
  );
}

export default ListingDetails;
