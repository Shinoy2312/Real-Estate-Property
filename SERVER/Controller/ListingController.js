import Product from "../Model/ListingSchema.js";

import multer from "multer";
import path from "path";

// export const addProduct = async (req, res, next) => {
//   try {
//     const { 
//       name, description, address, regularPrice, discountPrice, 
//       bathrooms, bedrooms, furnished, parking, offer, sale,rent,
//       imageUrls, 
//     } = req.body;
//     console.log(req.body);
    

//     // Corrected missing data check
//     if (!name || !description || !address || !regularPrice || !discountPrice || 
//         !bathrooms || !bedrooms || !furnished || !parking || !sale|| !rent||
//         !offer || !imageUrls ) {
//       return res.status(400).json({ status: false, message: "Missing required fields" });
//     }

//     const newProduct = new Product({
//       name, description, address, regularPrice, discountPrice, 
//       bathrooms, bedrooms, furnished, parking, offer, sale,rent,
//       imageUrls,
//     });

//     const saveProduct = await newProduct.save();

//     if (!saveProduct) {
//       return res.status(500).json({ status: false, message: "Product creation failed" });
//     }

//     res.status(201).json({
//       status: true,
//       message: "LIST ADDED SUCCESSFULLY!!!",
//       data: saveProduct,
//     });

//   } catch (err) {
//     console.error("Error adding product:", err);
//     res.status(500).json({ status: false, message: "Internal server error" });
//   }
// };


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Save images to 'uploads/' folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // Unique filename
  },
});

const upload = multer({ storage });



export const addProduct = async (req, res, next) => {
  try {
    console.log("Received data:", req.body);

    // Handle image uploads
    const imageBaseUrl = "http://localhost:8000/uploads/";
    const imageUrls = req.files ? req.files.map(file => imageBaseUrl + file.filename) : [];

    if (imageUrls.length === 0) {
      return res.status(400).json({ 
        status: false, 
        message: "At least one image is required" 
      });
    }

    // Extract fields from request body
    const { 
      name, description, address, 
      regularPrice, discountPrice, 
      bathrooms, bedrooms, 
      furnished, parking, offer, sale, rent 
    } = req.body;

    console.log("Parsed Request Body:", req.body);

    // Convert values to correct types
    const parsedRegularPrice = Number(regularPrice) || 0;
    const parsedDiscountPrice = Number(discountPrice) || 0;
    const parsedBedrooms = Number(bedrooms) || 0;
    const parsedBathrooms = Number(bathrooms) || 0;

    const isFurnished = furnished === "true" || furnished === true;
    const hasParking = parking === "true" || parking === true;
    const hasOffer = offer === "true" || offer === true;
    const isForSale = sale === "true" || sale === true;
    const isForRent = rent === "true" || rent === true;

    // Ensure valid strings
    const validatedName = name && name !== "undefined" ? name : "Untitled";
    const validatedDescription = description && description !== "undefined" ? description : "No description provided";
    const validatedAddress = address && address !== "undefined" ? address : "No address provided";

    // Create new product object
    const newProduct = new Product({
      name: validatedName,
      description: validatedDescription,
      address: validatedAddress,
      regularPrice: parsedRegularPrice,
      discountPrice: parsedDiscountPrice,
      bathrooms: parsedBathrooms,
      bedrooms: parsedBedrooms,
      furnished: isFurnished,
      parking: hasParking,
      offer: hasOffer,
      sale: isForSale,
      rent: isForRent,
      imageUrls,
    });

    // Save product to database
    const savedProduct = await newProduct.save();

    if (!savedProduct) {
      return res.status(500).json({ 
        status: false, 
        message: "Product creation failed" 
      });
    }

    res.status(201).json({
      status: true,
      message: "LIST ADDED SUCCESSFULLY!!!",
      data: savedProduct,
    });

  } catch (err) {
    console.error("Error adding product:", err);
    res.status(500).json({ 
      status: false, 
      message: "Internal server error" 
    });
  }
};


//working

// export const addProduct = async (req, res, next) => {
//   try {
//     const { 
//       name, description, address, regularPrice, discountPrice, 
//       bathrooms, bedrooms, furnished, parking, offer, sale, rent,
//       imageUrls, 
//     } = req.body;

//     console.log("Received data:", req.body);

//     // Ensure required fields are present
//     if (
//       !name || !description || !address ||
//       regularPrice === undefined || discountPrice === undefined ||
//       bathrooms === undefined || bedrooms === undefined ||
//       !imageUrls || !Array.isArray(imageUrls) || imageUrls.length === 0 // Ensure imageUrls is an array and not empty
//     ) {
//       return res.status(400).json({ status: false, message: "Missing required fields or imageUrls is empty" });
//     }

//     // Ensure bedrooms and bathrooms are numbers
//     const parsedBedrooms = Number(bedrooms);
//     const parsedBathrooms = Number(bathrooms);

//     const newProduct = new Product({
//       name, description, address, 
//       regularPrice, discountPrice, 
//       bathrooms: parsedBathrooms, 
//       bedrooms: parsedBedrooms, 
//       furnished, parking, offer, sale, rent,
//       imageUrls,
//     });

//     const saveProduct = await newProduct.save();

//     if (!saveProduct) {
//       return res.status(500).json({ status: false, message: "Product creation failed" });
//     }

//     res.status(201).json({
//       status: true,
//       message: "LIST ADDED SUCCESSFULLY!!!",
//       data: saveProduct,
//     });

//   } catch (err) {
//     console.error("Error adding product:", err);
//     res.status(500).json({ status: false, message: "Internal server error" });
//   }
// };



export const getProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (id) {
      // Fetch a single listing if an ID is provided
      const product = await Product.findById(id);
      if (!product) {
        return res.status(404).json({ status: false, message: "Listing not found" });
      }
      return res.status(200).json({ status: true, message: "Success", data: product });
    }

    // Fetch all listings if no ID is provided
    const listProduct = await Product.find();
    res.status(200).json({ status: true, message: "Success", data: listProduct });
  } catch (err) {
    console.error("Error fetching listings:", err);
    res.status(500).json({ status: false, message: "Internal server error" });
  }
};


// export const updateProduct = async (req, res, next) => {
//   try {
//     const { id, name, description, address, regularPrice, discountPrice, 
//       bathrooms, bedrooms, furnished, parking, offer, sale,rent,
//       imageUrls, } = req.body; // Extract ID from body

//     if (!id) {
//       return res.status(400).json({ status: false, message: "ID is required" });
//     }

//     const updateValue = await Product.findByIdAndUpdate(
//       id,
//       { name, description, address, regularPrice, discountPrice, 
//         bathrooms, bedrooms, furnished, parking, offer, sale,rent,
//         imageUrls, 
//       },
//       { new: true } // Returns updated document
//     );

//     if (!updateValue) {
//       return res.status(404).json({ status: false, message: "Product not found" });
//     }

//     res.status(200).json({
//       status: true,
//       message: "LIST updated successfully!!!",
//       data: updateValue,
//     });

//   } catch (err) {
//     console.error("Error updating product:", err);
//     res.status(500).json({ status: false, message: "Internal server error" });
//   }
// };

export const updateProduct = async (req, res, next) => {
  try {
    const { id, ...updateFields } = req.body; // Extract ID separately

    if (!id) {
      return res.status(400).json({ status: false, message: "ID is required" });
    }

    // Handle image uploads
    const imageBaseUrl = "http://localhost:8000/uploads/";
    let newImageUrls = req.files ? req.files.map(file => imageBaseUrl + file.filename) : [];

    // If new images are uploaded, update imageUrls
    if (newImageUrls.length > 0) {
      updateFields.imageUrls = newImageUrls;
    }

    const updateValue = await Product.findByIdAndUpdate(
      id,
      { $set: updateFields }, // Only update provided fields
      { new: true, runValidators: true } // Return updated doc, ensure validation
    );

    if (!updateValue) {
      return res.status(404).json({ status: false, message: "Product not found" });
    }

    res.status(200).json({
      status: true,
      message: "LIST updated successfully!!!",
      data: updateValue,
    });

  } catch (err) {
    console.error("Error updating product:", err);
    res.status(500).json({ status: false, message: "Internal server error" });
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.body;
    if (!id) {
      res.status(400).json({
        status: false,
        message: "Product ID is required",
      });
      return;
    }

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deleteProduct) {
      res.status(404).json({
        status: false,
        message: "Product not found",
      });
    } else {
      res.status(200).json({
        status: true,
        message: "LIST deleteD successfully!!!",
        data: deletedProduct,
      });
    }
  } catch (err) {
    console.log(err);
  }
};

