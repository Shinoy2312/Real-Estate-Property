import Contact from "../Model/ContactShema.js";

// Submit Contact Form
export const submitContactForm = async (req, res) => {
  try {
    const { propertyName, yourName, contactNumber, email, message } = req.body;

    const newContact = new Contact({
      propertyName,
      yourName,
      contactNumber,
      email,
      message,
    });

    await newContact.save();
    res.status(201).json({ message: "Contact form submitted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Server error, please try again later" });
  }
};

// Get All Contact Submissions
export const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch contacts" });
  }
};
