import express from "express";
import dotenv from "dotenv";
import cors from "cors"
import { toNodeHandler } from 'better-auth/node'
import { auth } from "./lib/auth.ts";
import { apiRouter } from "./routes/api.ts";

dotenv.config();

export const app = express();

const PORT = process.env.PORT || 5000;
const URL = process.env.FRONTEND_URL || "http://localhost:3000";

app.use(
  cors({
    origin: URL, 
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // credentials (cookies, authorization headers, etc.)
  })
);

app.all("/api/auth/*splat", toNodeHandler(auth)); 
app.use(express.json());

app.use("/api", apiRouter);

app.get("/",(req,res)=>{
    res.send("Dynamite Server is Running");
})

app.get("/device", async (req,res)=>{
    const {user_code} = req.query;
    res.redirect(`${URL}/device?user_code=${user_code}`);
})

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`Server is at port ${PORT}`);
  });
}

