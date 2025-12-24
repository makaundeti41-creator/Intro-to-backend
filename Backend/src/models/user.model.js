import mongoose, {Schema} from "mongoose";

import bcrypt from "bcrypt";

const userSchema = new Schema(
    {
        username:{
            type: String,
            required: true,
            unique:true,
            lowercase:true,
            trim:true,
            minLength:1,
            maxLength:25,
        },
        password:{
            type:String,
            required:true,
            minLength:6,
            maxLength:20,
        },

        email:{
            type:String,
            required: true,
            unique:true,
            lowercase:true,
            trim:true,
            minLength:1,
            maxLength:25,
        },
    },
    {
        timestamps:true,
    }
)


//before saving any password, you have to hash it
userSchema.pre("save", async function (next){
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10);




});

// compare passwords
userSchema. methods.comparePassword = async function (password){
    return bcrypt.compare(password,this.password);
}




export const User = mongoose.model("User", userSchema);

