import User from "../model/userModel.js";
import bcrypt from "bcryptjs";
import validator from "validator";
import { genToken } from "../config/token.js";
import { genToken1 } from "../config/token.js";
export const registration = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existUser = await User.findOne({ email });
        if (existUser) {
            return res.status(400).json({ message: "User already exists" });
        }
        if (!validator.isEmail(email)) {
            return res.status(400).json({ message: "Invalid email format" });
        }
        if (password.length < 8) {
            return res.status(400).json({ message: "Password must be at least 8 characters long" });
        }
        let hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hashedPassword });
        let token = await genToken(user._id);
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        return res.status(201).json(user);
    } catch (error) {
        console.log("registration error");
        return res.status(500).json({ message: `registration error ${error}` });
    }
}
export const login = async (req, res) => {
    try {
        let { email, password } = req.body;
        let user = await User.findOne({ email })
        if (!user) {
            return res.status(404).json({ message: `User not found` });
        }
        let isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        let token = await genToken(user._id);
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        return res.status(201).json(user);
    } catch (error) {
        console.log("login error",error);
        return res.status(500).json({ 
                message: error.message });

    }


}
export const LogOut = async (req, res) => {
    try {
        res.clearCookie("token");
        return res.status(200).json({ message: "LogOut successful" });
    }catch (error) {
        console.log("LogOut error");
        return res.status(500).json({ message: `LogOut error ${error}` });

    }

}
export const googleLogin = async (req, res) => {
    try{
        let {name,email} = req.body;
        let user = await User.findOne({ email })
        if(!user){
            user = await User.create({ 
                name, email
            });
        }
        
        let token = await genToken(user._id);
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        return res.status(200).json(user);

    }catch(error){
          console.log("googleLogin error",error);
             res.status(500).json({ 
                message: error.message });
    }
}

export const adminLogin = async (req, res) => {
    try{
        let {email,password} = req.body;
        if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD){
            let token = await genToken1(email);
            res.cookie("token", token, {
                httpOnly: true,
                secure: false,
                sameSite: "strict",
                maxAge: 7 * 24 * 60 * 60 * 1000
            })
            return res.status(200).json(token);
        }
        return res.status(400).json({ message: "Invalid admin credentials" });
    } catch(error){
        console.log("adminLogin error",error);
        return res.status(500).json({ message:`AdminLogin error ${error}` });
    }
}
