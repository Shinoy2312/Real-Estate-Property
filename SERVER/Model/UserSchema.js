import mongoose from "mongoose";

const userSchema= new mongoose.Schema({
    user_name:{type:String,
        require:true
    },
    email:{type:String,
        require:true
    },
  
    password:{type:String,
        require:true
    },
    contact:{type:Number,
        require:true
    },
    image:{
        type:String,
        require:true
    },
    role:{
        type:String,
        default:"client"
    }
})
    




const User=mongoose.model('users',userSchema)

export default User

