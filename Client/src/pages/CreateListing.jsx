import axios from "axios";
import React, { useState } from "react";

function CreateListing() {
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(""); // ✅ Success message state
  const [files, setFiles] = useState([]);
  const [imageUrls, setImageUrls] = useState([]);
  const [formDataState, setFormData] = useState({
    name: "",
    description: "",
    address: "",
    sale: false,
    rent: false,
    parking: false,
    furnished: false,
    offer: false,
    bedrooms: 1,
    bathrooms: 1,
    regularPrice: 50,
    discountPrice: 0,
  });

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    if (selectedFiles.length + imageUrls.length > 6) {
      setError("You can only upload up to 6 images.");
      return;
    }
    setFiles((prevFiles) => [...prevFiles, ...selectedFiles]);
    setError(null);
  };

  const handleImagePreview = () => {
    if (files.length === 0) {
      setError("Please select images.");
      return;
    }
    const previewUrls = files.map((file) => URL.createObjectURL(file));
    setImageUrls((prevUrls) => [...prevUrls, ...previewUrls]);
  };

  const handleRemoveImage = (index) => {
    setImageUrls((prevUrls) => prevUrls.filter((_, i) => i !== index));
    setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (files.length === 0) {
      setError("Please upload at least one image.");
      return;
    }

    const formData = new FormData();

    Object.keys(formDataState).forEach((key) => {
      formData.append(key, formDataState[key]);
    });

    files.forEach((file) => {
      formData.append("images", file);
    });

    try {
      const response = await axios.post("http://localhost:8000/listing/add", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Response:", response.data);
      setSuccessMessage("Listing created successfully! 🎉"); // ✅ Set success message
      setError(null); // ✅ Clear any previous errors

      // ✅ Clear form fields after submission
      setFormData({
        name: "",
        description: "",
        address: "",
        sale: false,
        rent: false,
        parking: false,
        furnished: false,
        offer: false,
        bedrooms: 1,
        bathrooms: 1,
        regularPrice: 50,
        discountPrice: 0,
      });
      setFiles([]);
      setImageUrls([]);

      // ✅ Auto-hide success message after 3 seconds
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (error) {
      console.error("Error uploading images:", error);
      setError("Failed to create listing. Please try again.");
      setSuccessMessage(""); // Clear success message on error
    }
  };

  return (
    <main className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg">
      <h1 className="text-3xl font-bold text-center mb-6">Create a Listing</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <input
            type="text"
            id="name"
            placeholder="Property Name"
            value={formDataState.name}
            onChange={handleChange}
            required
            className="border p-3 rounded-md w-full"
          />
          <textarea
            id="description"
            placeholder="Description"
            value={formDataState.description}
            onChange={handleChange}
            required
            className="border p-3 rounded-md w-full"
          />
          <input
            type="text"
            id="address"
            placeholder="Address"
            value={formDataState.address}
            onChange={handleChange}
            required
            className="border p-3 rounded-md w-full"
          />
          <div className="grid grid-cols-2 gap-4">
            {["sale", "rent", "parking", "furnished", "offer"].map((id) => (
              <label key={id} className="flex items-center gap-2">
                <input type="checkbox" id={id} checked={formDataState[id]} onChange={handleChange} className="w-5 h-5" />
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </label>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium">Bedrooms</label>
              <input type="number" id="bedrooms" min="1" value={formDataState.bedrooms} onChange={handleChange} className="border p-2 rounded-md w-full" />
            </div>
            <div>
              <label className="block text-sm font-medium">Bathrooms</label>
              <input type="number" id="bathrooms" min="1" value={formDataState.bathrooms} onChange={handleChange} className="border p-2 rounded-md w-full" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium">Regular Price ($)</label>
            <input type="number" id="regularPrice" min="50" value={formDataState.regularPrice} onChange={handleChange} className="border p-2 rounded-md w-full" />
          </div>
          <div>
            <label className="block text-sm font-medium">Discount Price ($)</label>
            <input type="number" id="discountPrice" min="0" value={formDataState.discountPrice} onChange={handleChange} className="border p-2 rounded-md w-full" />
          </div>
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-medium">Upload Images (Max: 6)</label>
          <input type="file" onChange={handleFileChange} multiple accept="image/*" className="border p-3 rounded-md w-full" />
          <button type="button" onClick={handleImagePreview} className="mt-2 text-green-900 border border-green-700 bg-green-200 py-2 px-4 rounded-md">
            Preview Images
          </button>
          <div className="flex flex-wrap gap-4 mt-4">
            {imageUrls.map((url, index) => (
              <div key={index} className="relative w-24 h-24">
                <img src={url} alt="preview" className="w-full h-full object-cover rounded-md" />
                <button type="button" onClick={() => handleRemoveImage(index)} className="absolute top-0 right-0 bg-red-500 text-white text-xs px-2 py-1 rounded-md">
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
        <button type="submit" className="col-span-2 bg-slate-700 text-white py-3 px-6 rounded-md">
          Save Listing
        </button>
        {successMessage && <p className="text-green-600 text-center col-span-2">{successMessage}</p>}
        {error && <p className="text-red-600 text-center col-span-2">{error}</p>}
      </form>
    </main>
  );
}

export default CreateListing;
