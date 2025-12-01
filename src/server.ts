import dotenv from "dotenv";
import express from "express";

dotenv.config();

const app = express();

//middleware
app.use(express.json());



const port = 5000;

app.listen(port , () => {
  console.log("Server running on port" + port);
})

