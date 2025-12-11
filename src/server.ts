import dotenv from "dotenv";
import express from "express";
import authRouter from "./route/auth.routes";

dotenv.config();

const app = express();

//middleware
app.use(express.json());

//all routes inside authRouter will have the refix /api/auth
app.use("/api/auth",authRouter);



const port = 5000;

app.listen(port , () => {
  console.log("Server running on port" + port);
})

