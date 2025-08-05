import express from "express";
import { submitContactForm, getAllContacts } from "../Controller/ContactController.js";

const router = express.Router();

// Submit Contact Form
router.post("/submit", submitContactForm);

// Get All Contacts
router.get("/all", getAllContacts);

export default router;
