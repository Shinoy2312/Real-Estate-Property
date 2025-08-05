import { Router } from "express";
// import authCheck from "../Middleware/authCheck.js"
import multer from "multer";

import {addProduct,getProduct,updateProduct,deleteProduct} from "../Controller/ListingController.js"

const router = Router();

const upload = multer({ dest: "uploads/" });

// router.use(authCheck);
// router.post("/add", addProduct);
router.post("/add", upload.array("images", 10), addProduct);

router.get("/showlist", getProduct); // Fetch all listings
router.get("/showlist/:id", getProduct); // Fetch a specific listing by ID
router.put("/update", upload.array("images", 10), updateProduct);
router.delete("/delete", deleteProduct);

export default router