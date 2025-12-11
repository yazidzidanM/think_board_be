import express from'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db';
import noteRouter from './routes/note.route';

dotenv.config();

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
}))

// app.post("/api/note", (req, res) => {
//   console.log("REQ BODY:", req.body);
// });


app.use("/api/note", noteRouter)

connectDB().then(() => {
  app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`)
  })
})
