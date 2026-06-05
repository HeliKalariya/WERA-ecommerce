// couponRoute.js

import express from "express";
import adminAuth from "../middleware/adminAuth.js";
import authUser from "../middleware/auth.js";
import { 
    createCoupon, 
    getAllCoupons, 
    getCouponById, 
    updateCoupon, 
    deleteCoupon,
    validateCoupon,
    
} from "../controllers/couponController.js";
const couponRouter = express.Router();

// ✅ Admin Routes (Require Admin Authentication)
couponRouter.post("/create", adminAuth, createCoupon);
couponRouter.get("/all", getAllCoupons);
couponRouter.get("/:id", adminAuth, getCouponById);
couponRouter.put("/update/:id", adminAuth, updateCoupon);
couponRouter.delete("/delete/:id", adminAuth, deleteCoupon);

// ✅ User Routes (Require User Authentication)
couponRouter.post("/validate", authUser, validateCoupon);

// // ✅ Public Route (No Authentication Required)
// couponRouter.get("/active", getActiveCoupons);

export default couponRouter;