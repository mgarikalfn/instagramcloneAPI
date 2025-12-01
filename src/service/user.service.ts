import { prisma } from "../lib/prisma";
import bcrypt from "bcryptjs";
import validator from "validator";

async function registerUser(email:string, username:string, password:string){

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