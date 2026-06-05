import couponModel from "../models/couponModel.js";

// ✅ Create a new coupon (Admin Only)
const createCoupon = async (req, res) => {
    try {
        const newCoupon = new couponModel(req.body);
        await newCoupon.save();
        res.status(201).json({ success: true, message: "Coupon Created Successfully", coupon: newCoupon });
    } catch (error) {
        console.error("Create Coupon Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// ✅ Get all coupons (Admin Only)
const getAllCoupons = async (req, res) => {
    try {
        const currentDate = new Date();

        // 🔴 Auto-disable expired coupons without removing them
        await couponModel.updateMany(
            { expiresAt: { $lt: currentDate }, isActive: true },
            { isActive: false }
        );

        // ✅ Fetch all coupons (including inactive ones)
        const coupons = await couponModel.find().sort({ createdAt: -1 });

        res.status(200).json({ success: true, coupons });
    } catch (error) {
        console.error("❌ Get All Coupons Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};



// ✅ Get a single coupon by ID (Admin Only)
const getCouponById = async (req, res) => {
    try {
        const coupon = await couponModel.findById(req.params.id);
        if (!coupon) {
            return res.status(404).json({ success: false, message: "Coupon not found" });
        }
        res.status(200).json({ success: true, coupon });
    } catch (error) {
        console.error("Get Coupon by ID Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// ✅ Update a coupon (Admin Only)
const updateCoupon = async (req, res) => {
    try {
        const updatedCoupon = await couponModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedCoupon) {
            return res.status(404).json({ success: false, message: "Coupon not found" });
        }
        res.status(200).json({ success: true, message: "Coupon Updated Successfully", coupon: updatedCoupon });
    } catch (error) {
        console.error("Update Coupon Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// ✅ Delete a coupon (Admin Only)
const deleteCoupon = async (req, res) => {
    try {
        const coupon = await couponModel.findByIdAndDelete(req.params.id);
        if (!coupon) {
            return res.status(404).json({ success: false, message: "Coupon not found" });
        }
        res.status(200).json({ success: true, message: "Coupon Deleted Successfully" });
    } catch (error) {
        console.error("Delete Coupon Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};
// couponController.js

// ✅ Validate and apply coupon (User Only)
const validateCoupon = async (req, res) => {
    try {
        const { code, totalAmount } = req.body;
        const coupon = await couponModel.findOne({ code });

        if (!coupon) {
            return res.status(404).json({ success: false, message: "Coupon not found" });
        }

        // 🔴 Check if the coupon has expired
        if (coupon.expiresAt < new Date()) {
            await couponModel.updateOne({ _id: coupon._id }, { isActive: false });  // Auto-disable it
            return res.status(400).json({ success: false, message: "Coupon has expired" });
        }

        if (!coupon.isActive) {
            return res.status(400).json({ success: false, message: "Coupon is inactive" });
        }

        if (totalAmount < coupon.minOrderValue) {
            return res.status(400).json({ success: false, message: `Minimum order value of ${coupon.minOrderValue} required` });
        }

        let discount = 0;
        if (coupon.discountType === "percentage") {
            discount = (totalAmount * coupon.discountValue) / 100;
        } else if (coupon.discountType === "fixed") {
            discount = coupon.discountValue;
        }

        res.status(200).json({ success: true, discount, coupon });
    } catch (error) {
        console.error("❌ Validate Coupon Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};


// ✅ Get All Active Coupons (No Authentication Required)
const getActiveCoupons = async (req, res) => {
    try {
        const currentDate = new Date();

        // 🔴 Auto-disable expired coupons
        await couponModel.updateMany(
            { expiresAt: { $lt: currentDate }, isActive: true },
            { isActive: false }
        );

        // ✅ Fetch only active coupons
        const coupons = await couponModel.find({ isActive: true, expiresAt: { $gte: currentDate } });

        res.status(200).json({ success: true, coupons });
    } catch (error) {
        console.error("❌ Get Active Coupons Error:", error);
        res.status(500).json({ success: false, message: "Failed to fetch active coupons" });
    }
};


export { createCoupon, getAllCoupons, getCouponById, updateCoupon, deleteCoupon,validateCoupon, getActiveCoupons };
