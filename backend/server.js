import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';
import profileRouter from './routes/profileRoute.js';  // Import the profile route
import couponRouter from './routes/couponRoute.js';  // Import the coupon route

// App Config
const app = express();
const port = process.env.PORT || 4000;
connectDB();
connectCloudinary();

// Middlewares
app.use(express.json());

app.use(cors());
app.use('/api/coupons', couponRouter);  // Use the coupon route




// API Endpoints
app.use('/api/user', userRouter);
app.use('/api/product', productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/order', orderRouter);
app.use('/api/user/profile', profileRouter);

app.get('/', (req, res) => {
  res.send("API Working");
});

app.listen(port, () => console.log("Server started on port: " + port));
