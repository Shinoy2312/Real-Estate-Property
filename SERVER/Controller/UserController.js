
import User from "../model/UserSchema.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

// REGISTER *************************************************************************************************

export const register=async (req,res,next)=>{
    try{
        const{user_name,email,password,contact,role}=req.body
        
        if(!email){
            console.log("not found");
        
        }
       
        const existingUser=await User.findOne({email})
        if(existingUser){
            console.log("user with this email already declared");
            
        }
        const saltRounds=10
        const salt=bcrypt.genSaltSync(saltRounds)
        const hash=bcrypt.hashSync(password,salt)
        const newUser=new User({user_name,email,password:hash,contact,role})



        if (req.file && req.file.filename) {
        newUser.image = process.env.BASE_URL + "/image/" + req.file.filename;

          }

        const saveUser=await newUser.save()
        res.status(200).json({
            status:true,
            message:"user registered successfully",
            data:saveUser
        })
    }catch(err){
                    console.log("err");
                    
        }
    }


    // LOGIN ***********************************************************************************************

  export  const login=async(req,res,next)=>{
        try{
            const{email,password}=req.body
            if(!email){
                console.log('invalid input data');
                
            }else{
                const user= await User.findOne({email:email})
                console.log("data",user);
                
                if(!user){
                    console.log('invalid cardentials');
                    
                }else{
                    const isPassword = await bcrypt.compare(req.body.password, user.password)
                    console.log(isPassword,"log");
                    
                    if(isPassword){
                        const token=jwt.sign({userId:user._id, userEmail:user.email, role:user.role},
                            process.env.JWT_SECRET,
                            {expiresIn:process.env.JWT_TOKEN_EXPIRY}
                        )
                        res.status(200).json({
                            status:true,
                            message:"",
                            data:null,
                            result:user,
                            access_token:token
                        })
                    }
                    else{
                        console.log("oops invalid cardentials");
                        
                    }
                }
            }


        }
        catch(err){
            console.log(err);
            

        }
    }

    export const getUser = async (req, res, next) => {
        
        try {
          const { userId } = req.userDetails; 
          console.log("data");
          
          const user = await User.findById(userId).select('-password'); 
        
          res.status(200).json({
            status: true,
            message: "User details retrieved successfully",
            data: user
          });
        } catch (err) {
            console.log(err);
            
        }
      };

      export const updatedUser = async (req, res, next) => {
        try {
          const { userId } = req.userDetails;
          const { user_name, password, contact } = req.body;
      
          // Prepare update fields
          const updatedData = { user_name, contact };
      
          // Hash new password if provided
          if (password) {
            const salt = bcrypt.genSaltSync(10);
            updatedData.password = bcrypt.hashSync(password, salt);
          }
      
          // Update profile image if uploaded
          if (req.file) {
            updatedData.image = process.env.BASE_URL + "/image/" + req.file.filename;
          }
      
          // Find and update user
          const updatedUser = await User.findByIdAndUpdate(userId, updatedData, { new: true }).select("-password");
      
          res.status(200).json({ status: true, message: "Profile updated successfully", data: updatedUser });
        } catch (err) {
          console.error("Update error:", err);
          res.status(500).json({ status: false, message: "Update failed", error: err.message });
        }
      };
      
      // DELETE USER ACCOUNT
      export const deletedUser = async (req, res, next) => {
        try {
            const { userId } = req.params; // Extract userId from request params
    
            if (!userId) {
                return res.status(400).json({ status: false, message: "User ID is required" });
            }
    
            console.log("Received userId:", userId);
    
            // Check if the user exists before deleting
            const user = await User.findById(userId);
            if (!user) {
                return res.status(404).json({ status: false, message: "User not found" });
            }
    
            // Perform the deletion
            await User.findByIdAndDelete(userId);
    
            res.status(200).json({ status: true, message: "User deleted successfully" });
        } catch (err) {
            console.error("Delete error:", err);
            res.status(500).json({ status: false, message: "Deletion failed", error: err.message });
        }
    };
    
    
    // ✅ Make sure your route matches this
    
      
      export const getClientUsers = async (req, res, next) => {

        try {
    
          const clients = await User.find({ role: 'client'}).select('-password')
          console.log(clients,"dataa");
          if (!clients || clients.length === 0) {
    
            return next(new HttpError("No client users found", 404));
          }
    
          res.status(200).json({
            status: true,
            message: "Client users retrieved successfully",
            data: clients
          });
    
    
        } catch (err) {
    
          return next(new HttpError("Oops! Process failed, please contact admin", 500));
        }
      };

      


