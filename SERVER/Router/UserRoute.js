import { Router } from "express";
import { register, login, getUser, deletedUser, updatedUser, getClientUsers } from "../Controller/UserController.js";
import upload from "../Middleware/Multer/fileupload.js";
import authCheck from "../Middleware/authCheck.js";

const router = Router();

router.post('/login', login);
router.post('/register', upload.single("image"), register);
router.post('/clients', getClientUsers);
router.delete('/delete/:userId', deletedUser);



router.use(authCheck);
router.post('/profileview', getUser);


router.put('/update', upload.single("image"), updatedUser); // Update profile

export default router;
