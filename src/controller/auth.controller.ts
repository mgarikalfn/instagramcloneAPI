import {Request , Response} from "express";
import {getCurrentUser, loginUser , registerUser} from "../service/user.service"

export async function signupController(req:Request, res:Response){
    const { email ,username , password} = req.body;
    
    try{
        const user = await registerUser(email , username, password);

        const {passwordHash , ...safeUser} = user;
        return res.status(201).json({
            success:true,
            message:"user registered successfully",
            safeUser,
        })
    }catch(error :any) {
        return res.status(400).json({
            success:false,
            message:error.message || "Registration failed",
        })
    }
}

export async function loginController(req:Request , res:Response){
    const {email ,password} = req.body;

    try{
        const {user , token} = await loginUser(email ,password);

        return res.json({
            success:true,
            token,
            user,
        });
    }catch(error :any){
        return res.status(400).json({
            success:false,
            message:error.message || "Login failed",
        })
    }
}

export async function meController(req:Request , res:Response){
    try{
        const userId = req.user?.userId;
        const user = await getCurrentUser(userId);

        return res.json({
            success:true,
            user,
        });
    }catch(error :any){
        return res.status(400).json({
            success:false,
            message:error.message || "could not fetch user",
        })
    }
}