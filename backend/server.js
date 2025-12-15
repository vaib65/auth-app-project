import express from 'express'
import  dotenv  from 'dotenv'
import cors from 'cors'
import connectDB from './config/db.js';
import userRouter from './routes/auth.routes.js';

dotenv.config({
  path: "./.env",
});

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);

//common middleware
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }))

//api endpoints

app.use("/api/auth",userRouter)


app.get('/', (req, res) => {
    res.send("Auth api running")
})

const PORT = process.env.PORT || 3000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on ${PORT}`)
        })
    }).catch((err) => {
        console.log("MongoDb connection error", err);
    })
