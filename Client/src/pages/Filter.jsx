import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Filter = () => {
  const [listings, setListings] = useState([]);
  const [filteredListings, setFilteredListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtersApplied, setFiltersApplied] = useState(false);
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    bedrooms: "",
    bathrooms: "",
    parking: "",
    furnished: "",
    minPrice: "",
    maxPrice: "",
  });

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:8000/listing/showlist");
      setListings(response.data.data || []);
      setFilteredListings(response.data.data || []);
    } catch (error) {
      console.error("Error fetching listings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const applyFilters = () => {
    let filtered = listings.filter((listing) => {
      return (
        (filters.bedrooms === "" || listing.bedrooms === Number(filters.bedrooms)) &&
        (filters.bathrooms === "" || listing.bathrooms === Number(filters.bathrooms)) &&
        (filters.parking === "" || listing.parking === (filters.parking === "true")) &&
        (filters.furnished === "" || listing.furnished === (filters.furnished === "true")) &&
        (filters.minPrice === "" || listing.regularPrice >= Number(filters.minPrice)) &&
        (filters.maxPrice === "" || listing.regularPrice <= Number(filters.maxPrice))
      );
    });
    setFilteredListings(filtered);
    setFiltersApplied(true); // Mark that filters have been applied
  };

  const handleViewDetails = (id) => {
    navigate(`/listing/${id}`);
  };

  return (
    <div className="container mx-auto p-8 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Search Properties</h2>

      {/* Filter Section */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        <div>
          <label className="block text-gray-700 mb-1">Bedrooms</label>
          <input name="bedrooms" type="number" placeholder="Enter Bedrooms" className="border p-3 rounded-lg w-full" onChange={handleFilterChange} />
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Bathrooms</label>
          <input name="bathrooms" type="number" placeholder="Enter Bathrooms" className="border p-3 rounded-lg w-full" onChange={handleFilterChange} />
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Parking</label>
          <select name="parking" className="border p-3 rounded-lg w-full" onChange={handleFilterChange}>
            <option value="">Select Parking</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Furnished</label>
          <select name="furnished" className="border p-3 rounded-lg w-full" onChange={handleFilterChange}>
            <option value="">Select Furnished</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Min Price</label>
          <input name="minPrice" type="number" placeholder="Enter Min Price" className="border p-3 rounded-lg w-full" onChange={handleFilterChange} />
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Max Price</label>
          <input name="maxPrice" type="number" placeholder="Enter Max Price" className="border p-3 rounded-lg w-full" onChange={handleFilterChange} />
        </div>
      </div>

      <div className="flex justify-center">
        <button className="bg-gray-700 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-gray-500 transition-all duration-300" onClick={applyFilters}>
          Apply Filters
        </button>
      </div>

      {/* Listings Section */}
      {loading ? (
        <p className="text-center text-gray-600 text-lg mt-8">Loading properties...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {filteredListings.length > 0 ? (
            filteredListings.map((listing) => (
              <div key={listing._id} className="border p-5 rounded-lg shadow-lg bg-white">
                <img
                  src={listing.imageUrls?.[0] || "https://via.placeholder.com/300"}
                  alt={listing.name}
                  className="w-full h-48 object-cover rounded-lg mb-3"
                />
                <h3 className="text-xl font-semibold text-gray-800">{listing.name}</h3>
                <p className="text-gray-600">{listing.address}</p>
                <p className="text-gray-700">Bedrooms: {listing.bedrooms}</p>
                <p className="text-gray-700">Bathrooms: {listing.bathrooms}</p>
                <p className="text-gray-700">Parking: {listing.parking ? "Yes" : "No"}</p>
                <p className="text-gray-700">Furnished: {listing.furnished ? "Yes" : "No"}</p>
                <p className="text-green-600 font-bold text-lg">${listing.regularPrice}</p>

                {/* Show View Details Button Only After Filters Are Applied */}
                {filtersApplied && (
                  <button
                    onClick={() => handleViewDetails(listing._id)}
                    className="bg-slate-600 text-white rounded-lg uppercase hover:opacity-75 p-3 text-center block mt-3"
                  >
                    View Details
                  </button>
                )}
              </div>
            ))
          ) : (
            <p className="text-center text-gray-600 text-lg">No properties found matching your filters.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Filter;
