import mongoose from "mongoose"

const userSchema =  new mongoose.Schema({
    name: {
        type: String 
    },
    email: {
        type: String    
    },
    password: {
        type: String
    },
    role: {
        type: String,
        default: "user"
    }
   
}, {timestamps: true})
export default mongoose.model("user", userSchema)