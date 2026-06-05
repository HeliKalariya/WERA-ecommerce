import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import razorpay from "razorpay";
import mongoose from "mongoose";

const currency = "inr";

const razorpayInstance = new razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

/// placing order using cod method
const placeOrder = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;
    const orderData = {
      userId,
      items,
      address,
      amount,
      paymentMethod: "COD",
      payment: "false",
      date: Date.now(),
    };
    const newOrder = new orderModel(orderData);
    await newOrder.save();

    await userModel.findByIdAndUpdate(userId, { cartData: {} });

    res.json({ success: true, message: "Order Placed" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// placing order using stripe method
const placeOrderStripe = async (req, res) => {};

// placing order using razorpay method
const placeOrderRazorpay = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;

    const orderData = {
      userId,
      items,
      address,
      amount,
      paymentMethod: "Razorpay",
      payment: false,
      date: Date.now(),
    };

    const newOrder = new orderModel(orderData);
    await newOrder.save();

    const options = {
      amount: amount * 100,
      currency: currency.toUpperCase(),
      receipt: newOrder._id.toString(),
    };
    await razorpayInstance.orders.create(options, (error, order) => {
      if (error) {
        console.log(error);
        return res.json({ success: false, message: error });
      }
      res.json({ success: true, order });
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const verifyRazorpay = async (req, res) => {
  try {
    const { userId, razorpay_order_id } = req.body;

    const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id);

    if (orderInfo.status === "paid") {
      await orderModel.findByIdAndUpdate(orderInfo.receipt, { payment: true });
      await userModel.findByIdAndUpdate(userId, { cartData: {} });
      res.json({ success: true, message: "Payment Successful" });
    } else {
      res.json({ success: false, message: "Payment Failed" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// // all orders data for admin panel
// const allOrders = async (req,res) =>{

//     try {
//         const orders = await orderModel.find({})
//         res.json({success:true,orders})
//     } catch (error) {
//         console.log(error)
//         res.json({success:false, message:error.message})

//     }

// }

// // users orders data for frontend
// const userOrders = async (req,res) =>{

//     try {

//         const {userId}=req.body
//         const orders = await orderModel.find({userId})
//         res.json({success:true,orders})

//     } catch (error) {
//         console.log(error)
//         res.json({success:false, message:error.message})

//     }

// }

// //update order status from admin panel
// const updateStatus = async (req,res) =>{

//     try {
//         const {orderId, status} = req.body
//         await orderModel.findByIdAndUpdate(orderId, {status})
//         res.json({success:true,message:'Status Updated'})
//     } catch (error) {
//         console.log(error)
//         res.json({success:false, message:error.message})

//     }

// }
// ✅ Cancel Order Item (User)
// const cancelOrderItem = async (req, res) => {
//     try {
//         const { orderId, productId } = req.body;

//         const order = await orderModel.findById(orderId);
//         if (!order) return res.json({ success: false, message: "Order not found." });

//         const item = order.items.find(i => i.productId === productId);
//         if (!item) return res.json({ success: false, message: "Item not found in the order." });

//         if (["Shipped", "Out for delivery", "Delivered"].includes(order.status)) {
//             return res.json({ success: false, message: "Cannot cancel after shipment." });
//         }

//         item.cancelRequest = true;
//         await order.save();

//         res.json({ success: true, message: "Cancel request submitted successfully." });
//     } catch (error) {
//         console.error("Error in cancelOrderItem:", error);
//         res.json({ success: false, message: "Internal Server Error" });
//     }
// };

const cancelOrderItem = async (req, res) => {
  try {
    const { orderId, productId, reason } = req.body;

    if (!reason || reason.trim() === "") {
      return res.json({
        success: false,
        message: "Cancellation reason is required.",
      });
    }

    const order = await orderModel.findById(orderId);
    if (!order)
      return res.json({ success: false, message: "Order not found." });

    const item = order.items.find((i) => i.productId === productId);
    if (!item)
      return res.json({
        success: false,
        message: "Item not found in the order.",
      });

    if (["Shipped", "Out for delivery", "Delivered"].includes(order.status)) {
      return res.json({
        success: false,
        message: "Cannot cancel after shipment.",
      });
    }

    item.cancelRequest = true;
    item.cancelReason = reason;
    await order.save();

    res.json({
      success: true,
      message: "Cancel request submitted successfully.",
    });
  } catch (error) {
    console.error("Error in cancelOrderItem:", error);
    res.json({ success: false, message: "Internal Server Error" });
  }
};

// ✅ Approve Cancel Request (Admin)
const approveCancelRequest = async (req, res) => {
  try {
    const { orderId, productId } = req.body;

    const order = await orderModel.findById(orderId);
    if (!order)
      return res.json({ success: false, message: "Order not found." });

    const item = order.items.find((i) => i.productId === productId);
    if (!item)
      return res.json({
        success: false,
        message: "Item not found in the order.",
      });

    item.cancelApproved = true;
    item.cancelRequest = false;
    await order.save();

    res.json({
      success: true,
      message: "Cancel request approved successfully.",
    });
  } catch (error) {
    console.error("Error in approveCancelRequest:", error);
    res.json({ success: false, message: "Internal Server Error" });
  }
};

// ✅ Return Order Item (User)
// const returnOrderItem = async (req, res) => {
//     try {
//         const { orderId, productId } = req.body;

//         const order = await orderModel.findById(orderId);
//         if (!order) return res.json({ success: false, message: "Order not found." });

//         const item = order.items.find(i => i.productId === productId);
//         if (!item) return res.json({ success: false, message: "Item not found in the order." });

//         if (order.status !== "Delivered") {
//             return res.json({ success: false, message: "Return only available after delivery." });
//         }

//         item.returnRequest = true;
//         await order.save();

//         res.json({ success: true, message: "Return request submitted successfully." });
//     } catch (error) {
//         console.error("Error in returnOrderItem:", error);
//         res.json({ success: false, message: "Internal Server Error" });
//     }
// };

const returnOrderItem = async (req, res) => {
  try {
    const { orderId, productId, reason } = req.body;

    if (!reason || reason.trim() === "") {
      return res.json({
        success: false,
        message: "Return reason is required.",
      });
    }

    const order = await orderModel.findById(orderId);
    if (!order)
      return res.json({ success: false, message: "Order not found." });

    const item = order.items.find((i) => i.productId === productId);
    if (!item)
      return res.json({
        success: false,
        message: "Item not found in the order.",
      });

    if (order.status !== "Delivered") {
      return res.json({
        success: false,
        message: "Return only available after delivery.",
      });
    }

    item.returnRequest = true;
    item.returnReason = reason;
    await order.save();

    res.json({
      success: true,
      message: "Return request submitted successfully.",
    });
  } catch (error) {
    console.error("Error in returnOrderItem:", error);
    res.json({ success: false, message: "Internal Server Error" });
  }
};

// ✅ Approve Return Request (Admin)
const approveReturnRequest = async (req, res) => {
  try {
    const { orderId, productId } = req.body;

    const order = await orderModel.findById(orderId);
    if (!order)
      return res.json({ success: false, message: "Order not found." });

    const item = order.items.find((i) => i.productId === productId);
    if (!item)
      return res.json({
        success: false,
        message: "Item not found in the order.",
      });

    item.returnApproved = true;
    item.returnRequest = false;
    await order.save();

    res.json({
      success: true,
      message: "Return request approved successfully.",
    });
  } catch (error) {
    console.error("Error in approveReturnOrder:", error);
    res.json({ success: false, message: "Internal Server Error" });
  }
};

// ✅ Fetch All Orders (Admin)
const allOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({});
    res.json({ success: true, orders });
  } catch (error) {
    console.error("Error in allOrders:", error);
    res.json({ success: false, message: error.message });
  }
};

// ✅ Fetch User Orders (Frontend)
const userOrders = async (req, res) => {
  try {
    const { userId } = req.body;
    const orders = await orderModel.find({ userId });

    res.json({ success: true, orders });
  } catch (error) {
    console.error("Error in userOrders:", error);
    res.json({ success: false, message: error.message });
  }
};

// ✅ Update Order Status (Admin)
const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    await orderModel.findByIdAndUpdate(orderId, { status });

    res.json({ success: true, message: "Order Status Updated" });
  } catch (error) {
    console.error("Error in updateStatus:", error);
    res.json({ success: false, message: error.message });
  }
};

export const getApprovedCanceledOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({ "items.cancelApproved": true });

    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.error("Error fetching approved canceled orders:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch approved canceled orders.",
    });
  }
};

// ✅ Fetch Approved Return Orders
export const getApprovedReturnOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({ "items.returnApproved": true });

    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.error("Error fetching approved return orders:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch approved return orders.",
    });
  }
};

// ✅ Exporting All Functions
export {
  placeOrder,
  placeOrderRazorpay,
  verifyRazorpay,
  allOrders,
  userOrders,
  updateStatus,
  cancelOrderItem,
  approveCancelRequest,
  returnOrderItem,
  approveReturnRequest,
};
