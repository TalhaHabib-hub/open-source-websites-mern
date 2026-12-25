import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodRoutes.js"
import userRouter from './routes/userRouter.js'
import cartRouter from './routes/cartRoutes.js'
import 'dotenv/config'
import orderRouter from "./routes/orderRoute.js"


//app config
const app = express()
const PORT = 4000

//middleware
app.use(express.json())// when ever a request is send from the fronted that request will be parsed in json

app.use(cors())//using this we can access backend from any frontend

//Talha get is an http method using that we can request data from the server
app.get("/", (req, res, next) => {
  res.send("API Working")
})

// db connection

//api endpoints
app.use("/api/food", foodRouter)
app.use('/images', express.static('uploads'))
app.use('/api/user', userRouter);
app.use('/api/cart', cartRouter)
app.use('/app/order',orderRouter)

await connectDB();
// app.listen(process.env.PORT || 4000, () => console.log(`Server started at http://localhost:${PORT}`));
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`)
})