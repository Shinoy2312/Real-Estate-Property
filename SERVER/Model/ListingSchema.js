import mongoose from "mongoose";

const listingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    address: { type: String, required: true },
    regularPrice: { type: Number, required: true },
    discountPrice: { type: Number, required: true },
    bathrooms: { type: Number, required: true },
    bedrooms: { type: Number, required: true },
    furnished: { type: Boolean, default: false }, // Added default value
    sale: { type: Boolean, default: false }, // Added default value
    rent: { type: Boolean, default: false }, // Added default value
    parking: { type: Boolean, default: false }, // Added default value
    offer: { type: Boolean, default: false },
   imageUrls: { type: [String], required: true }, // Enforcing array of strings
   
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", listingSchema);
export default Product;
