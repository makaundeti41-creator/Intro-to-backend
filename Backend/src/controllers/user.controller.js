import { User } from "../models/user.model.js";


const registerUser = async (req, res) => {
    try {
        const {username, password, email} = req. body;

        //basic validation

        if(!username || !password || !email) {
            return res.status(400). json({message: "All fields are important!"});
        }

        //check if user exists

        const existing = await User.findOne ({email: email.toLowerCase()});
        if (existing){
            return res.status(400).json({message: "User already exists!"});
        }

        //create new user
        const user = await User.create({
            username,
            password,
            email:email. toLowerCase(),
            loggedIn:false,
        });

        res.status(201).json({message: "User registered successfully",
            user: { id: user._id, username: user.username, email: user.email}
        })
    } catch (error) {
        res.status(500).json({message: "Internal server error", error: error.message});
    }
};

const loginUser = async (req, res) => {
    try {
        //Checking if user already exists

        const{email, password} = req.body;

        const user = await User.findOne({email:email.toLowerCase()});
        if (!user) 
            return res.status(400).json({message: "User does not exist!"});

  
        //compare passwords

        const isMatch = await user.comparePassword(password);
        if(!isMatch) return res.status(400).json({message: "Invalid credentials!"});

        res.status(200).json({message: "Login successful",
            user:{
                id: user.id,
                username: user.username,
                email: user.email,

            }
        })
    } catch (error) {
        res.status(500).json({message: "Internal server error"});
    }
 
}
const logoutUser = async (req, res) => {
    try {
        const {email} = req.body;

        const user = await User.findOne({email:email.toLowerCase()});
        if (!user)
            return res.status(404).json({message: "User not found!"});

        res.status(200).json({message: "Logout successful!"});
    } catch (error) {
        res.status(500).json({message: "Internal server error"});
    }
}
export {
    registerUser,
    loginUser,
    logoutUser
};
