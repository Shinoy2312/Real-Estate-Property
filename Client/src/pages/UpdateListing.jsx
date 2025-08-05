import axios from "axios";
import { useEffect, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa"; // Import icons


const UpdateListing = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const storedToken = localStorage.getItem("access_token");
 console.log(products,"products");
 
  useEffect(() => {
    fetchProducts();
  }, []);

  // Fetch product listings
  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:8000/listing/showlist", {
        headers: { Authorization: `Bearer ${storedToken}` },
      });
      const listings = response.data.data || [];
      setProducts(listings);
  
      // Store total listings count in localStorage
      localStorage.setItem("totalListings", listings.length);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };
  

  // Handle delete
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this listing?");
    if (!confirmDelete) return;
  
    try {
      await axios.delete("http://localhost:8000/listing/delete", {
        headers: { Authorization: `Bearer ${storedToken}` },
        data: { id },
      });
      setProducts(products.filter((product) => product._id !== id));
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };
  
  

  // Enable edit mode
  const handleEdit = (product) => {
    setEditingProduct({ ...product }); // Clone object to avoid state mutation
  };

  // Save edited product
  // const handleSave = async () => {
  //   if (!editingProduct) return;

  //   try {
  //     const response = await axios.put(
  //       'http://localhost:8000/listing/update',
  //       {
  //         id:editingProduct._id,
  //         editingProduct,
  //       },
  //       { headers: { Authorization: `Bearer ${storedToken}` } }
  //     );
  //     console.log(response,"response");


  //     if (response.data.success) {
  //       setProducts((prevProducts) =>
  //         prevProducts.map((product) =>
  //           product._id === editingProduct._id ? { ...editingProduct } : product
  //         )
  //       );

  //       setEditingProduct(null); // Exit edit mode after saving
  //       fetchProducts()
  //     } else {
  //       console.error("Failed to update listing:", response.data.message);
  //     }
  //   } catch (error) {
  //     console.error("Error updating product:", error);
  //   }
  // };

  const handleSave = async () => {
    if (!editingProduct) return;
  
    try {
      const response = await axios.put(
        "http://localhost:8000/listing/update",
        { ...editingProduct, id: editingProduct._id }, // ✅ Merge `id` properly
        { headers: { Authorization: `Bearer ${storedToken}` } }
      );
  
      console.log(response, "response");
  
      if (response.data.status) { 
        setProducts((prevProducts) =>
          prevProducts.map((product) =>
            product._id === editingProduct._id ? { ...response.data.data } : product
          )
        );
  
        setEditingProduct(null); 
        fetchProducts();
      } else {
        console.error("Failed to update listing:", response.data.message);
      }
    } catch (error) {
      console.error("Error updating product:", error);
    }
  };
  

  // Handle input change in edit mode
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditingProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingProduct((prev) => ({
          ...prev,
          imageUrls: [reader.result], // Update with new image
        }));
      };
      reader.readAsDataURL(file);
    }
  };
  

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">PROPERTY LISTS :</h2>
      <table className="min-w-full bg-white border rounded-lg shadow-md">
        <thead>
          <tr className="bg-gray-200">
          <th className="py-2 px-4 border">Property img</th>

            <th className="py-2 px-4 border">Property Name</th>
            <th className="py-2 px-4 border">Description</th>
            <th className="py-2 px-4 border">Address</th>
            <th className="py-2 px-4 border">Bedrooms</th>
            <th className="py-2 px-4 border">Bathrooms</th>
            <th className="py-2 px-4 border">Regular Price</th>
            <th className="py-2 px-4 border">Discount Price</th>
            <th className="py-2 px-4 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((product) => (
              <tr key={product._id} className="border-t">
                {editingProduct && editingProduct._id === product._id ? (
  <>
    <td className="py-2 px-4 border">
      {editingProduct.imageUrls && editingProduct.imageUrls.length > 0 ? (
        editingProduct.imageUrls.map((imageUrl, index) => (
          <img
            key={index}
            src={imageUrl}
            alt={`Property ${index}`}
            className="w-20 h-20 object-cover rounded"
          />
        ))
      ) : (
        <span>No Image Available</span>
      )}
      <input
        type="file"
        accept="image/*"
        onChange={(e) => handleImageChange(e)}
        className="border px-2 py-1 w-full mt-2"
      />
    </td>
    <td className="py-2 px-4 border">
      <input
        name="name"
        value={editingProduct.name}
        onChange={handleChange}
        className="border px-2 py-1 w-full"
      />
    </td>
    <td className="py-2 px-4 border">
      <input
        name="description"
        value={editingProduct.description}
        onChange={handleChange}
        className="border px-2 py-1 w-full"
      />
    </td>
    <td className="py-2 px-4 border">
      <input
        name="address"
        value={editingProduct.address}
        onChange={handleChange}
        className="border px-2 py-1 w-full"
      />
    </td>
    <td className="py-2 px-4 border">
      <input
        name="bedrooms"
        type="number"
        value={editingProduct.bedrooms}
        onChange={handleChange}
        className="border px-2 py-1 w-full"
      />
    </td>
    <td className="py-2 px-4 border">
      <input
        name="bathrooms"
        type="number"
        value={editingProduct.bathrooms}
        onChange={handleChange}
        className="border px-2 py-1 w-full"
      />
    </td>
    <td className="py-2 px-4 border">
      <input
        name="regularPrice"
        type="number"
        value={editingProduct.regularPrice}
        onChange={handleChange}
        className="border px-2 py-1 w-full"
      />
    </td>
    <td className="py-2 px-4 border">
      <input
        name="discountPrice"
        type="number"
        value={editingProduct.discountPrice}
        onChange={handleChange}
        className="border px-2 py-1 w-full"
      />
    </td>
    <td className="py-2 px-4 border">
      <button
        onClick={handleSave}
        className="bg-green-500 text-white px-3 py-1 rounded mr-2"
      >
        Save
      </button>
      <button
        onClick={() => setEditingProduct(null)}
        className="bg-gray-500 text-white px-3 py-1 rounded"
      >
        Cancel
      </button>
    </td>
  </>
) : (
                  <>
<td className="py-2 px-4 border">
  {product.imageUrls && product.imageUrls.length > 0 ? (
    product.imageUrls.map((imageUrl, index) => (
      <img key={index} src={imageUrl} alt={`Property ${index}`} className="w-20 h-20 object-cover rounded" />
    ))
  ) : (
    <span>No Image Available</span>
  )}
</td>
                    <td className="py-2 px-4 border">{product.name}</td>
                    <td className="py-2 px-4 border">{product.description}</td>
                    <td className="py-2 px-4 border">{product.address}</td>
                    <td className="py-2 px-4 border">{product.bedrooms}</td>
                    <td className="py-2 px-4 border">{product.bathrooms}</td>
                    <td className="py-2 px-4 border">${product.regularPrice}</td>
                    <td className="py-2 px-4 border">${product.discountPrice}</td>
                    <td className="py-2 px-4 border">
  <button
    onClick={() => handleEdit(product)}
    className="text-blue-500 hover:text-blue-700 transition-all"
  >
    <FaEdit className="text-xl" />
  </button>
  <button
    onClick={() => handleDelete(product._id)}
    className="text-red-500 hover:text-red-700 transition-all ml-3"
  >
    <FaTrash className="text-xl" />
  </button>
</td>
                  </>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="text-center p-4">No products found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UpdateListing;
