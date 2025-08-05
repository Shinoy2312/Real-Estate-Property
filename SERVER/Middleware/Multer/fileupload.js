import multer from "multer";

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './upload/image'); // Ensure this directory exists
    },
    filename: (req, file, cb) => {
        let name = file.originalname.replace(/\s\s+/g, ' '); // Remove extra spaces
        name = name.replace(/[&\/\\#, +()$~%'":=*?<>{}@-]/g, '_'); // Replace special characters
        cb(null, Date.now() + "-" + name);
    }
});

// Fix file filter to properly accept JPEG files
const fileFilterConfig = (req, file, cb) => {
    const allowedTypes = ["image/png", "image/jpeg", "image/jpg"]; // Allow both JPEG and JPG
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only JPEG, JPG, and PNG files are allowed!"), false);
    }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 1024 * 1024 * 10 }, // 10MB file limit
  fileFilter: fileFilterConfig
});


export default upload;
