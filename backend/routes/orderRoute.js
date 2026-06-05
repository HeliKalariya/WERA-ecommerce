import express from 'express'
import adminAuth from '../middleware/adminAuth.js'
import { placeOrder,placeOrderRazorpay,updateStatus,userOrders,allOrders, verifyRazorpay } from '../controllers/orderController.js'
import authUser from '../middleware/auth.js'
import { cancelOrderItem, 
    approveCancelRequest, 
    returnOrderItem, 
    approveReturnRequest,
    getApprovedCanceledOrders,getApprovedReturnOrders 
      } from '../controllers/orderController.js';


const orderRouter = express.Router()

//admin features
orderRouter.post('/list',adminAuth,allOrders)
orderRouter.post('/status',adminAuth,updateStatus)


//payment features
orderRouter.post('/place',authUser,placeOrder)
// orderRouter.post('/stripe',authUser,placeOrderStripe)
orderRouter.post('/razorpay',authUser,placeOrderRazorpay)

//user features
orderRouter.post('/userorders',authUser,userOrders)

//verify payment
orderRouter.post('/verifyRazorpay',authUser,verifyRazorpay)


// User Routes
orderRouter.post("/cancel", cancelOrderItem);  // User requests cancellation
orderRouter.post("/return", returnOrderItem);  // User requests return
orderRouter.get("/cancel-approved", getApprovedCanceledOrders);
orderRouter.get("/return-approved", getApprovedReturnOrders);

// Admin Routes
orderRouter.post("/cancel/approve", approveCancelRequest);  // Admin approves cancellation
orderRouter.post("/return/approve", approveReturnRequest);  // Admin approves return
// orderRouter.post("/refund", processRefund);  // Admin processes refund





export default orderRouter



