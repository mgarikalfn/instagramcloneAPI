import { prisma } from "../lib/prisma";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";
import validator from "validator";

export async function registerUser(email:string, username:string, password:string){

    const normalizedEmail = validator.normalizeEmail(email);
    if(!normalizedEmail){
        throw new  Error("Invalid email format");
    }

    const userExists = await prisma.user.findFirst({
        where :{ email : normalizedEmail}
    });

    if(userExists  ){
        throw new  Error("Email already in use");
    };

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
        data:{
            email: normalizedEmail,
            name: username.trim(),
            passwordHash:hashedPassword
        }
    });

    return user;
}

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function loginUser(email:string , password:string){
    const normalizedEmail = validator.normalizeEmail(email);
    if(!normalizedEmail){
        throw new  Error("Invalid email format");
    }

    const user = await prisma.user.findUnique({
        where :{email : normalizedEmail}
    });

    if(!user){
        throw new Error("Invalid email or password");
    }

    const passwordMatch = await bcrypt.compare(password , user.passwordHash);
    if(!passwordMatch){
        throw new Error("Invalid email or password")
    }

    //Build JWT session token
    const token = await new SignJWT({
        userId:user.id,
        email:user.email,
    })
     .setProtectedHeader({alg:"HS256"})
     .setExpirationTime("1h")
     .sign(secret);


    return { user , token};
    
}

export async function getCurrentUser(userId:string){
    const user = await prisma.user.findUnique({
        where:{id:userId},
        select:{
            id:true,
            email:true,
            name:true,
            createdAt:true,
        }
    })

    if(!user){
        throw new Error("user not found");
    }

    return user;
}